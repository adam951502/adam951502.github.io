import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const repoRoot = process.cwd();
const port = 4173;
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml"
};

const server = http.createServer((request, response) => {
  const requestPath = decodeURIComponent(new URL(request.url, `http://127.0.0.1:${port}`).pathname);
  const relativePath = requestPath === "/"
    ? "index.html"
    : requestPath.endsWith("/")
      ? `${requestPath.replace(/^\//, "")}index.html`
      : requestPath.replace(/^\//, "");
  const absolutePath = path.resolve(repoRoot, relativePath);

  if (!absolutePath.startsWith(repoRoot + path.sep) && absolutePath !== path.join(repoRoot, "index.html")) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(absolutePath, (error, body) => {
    if (error) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, { "Content-Type": mimeTypes[path.extname(absolutePath).toLowerCase()] || "application/octet-stream" });
    response.end(body);
  });
});

await new Promise((resolve) => server.listen(port, "127.0.0.1", resolve));

const executableCandidates = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser"
].filter(Boolean);
const executablePath = executableCandidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) {
  server.close();
  throw new Error(`Chrome/Chromium executable not found. Checked: ${executableCandidates.join(", ")}`);
}

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"]
});

const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const pageErrors = [];
const consoleErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});

async function assertSkillIconsContained(label) {
  const rows = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".skill-row")).map((row, index) => {
      const icon = row.querySelector(".skill-icon");
      if (!icon) return { index, valid: false };

      const rowRect = row.getBoundingClientRect();
      const iconRect = icon.getBoundingClientRect();
      const style = getComputedStyle(icon);
      return {
        index,
        valid: true,
        display: style.display,
        visibility: style.visibility,
        rowLeft: rowRect.left,
        rowRight: rowRect.right,
        rowTop: rowRect.top,
        rowBottom: rowRect.bottom,
        iconLeft: iconRect.left,
        iconRight: iconRect.right,
        iconTop: iconRect.top,
        iconBottom: iconRect.bottom,
        iconWidth: iconRect.width,
        iconHeight: iconRect.height
      };
    })
  );

  if (rows.length !== 4) throw new Error(`Expected 4 skill rows at ${label} viewport, got ${rows.length}`);

  for (const row of rows) {
    if (!row.valid) throw new Error(`Skill row ${row.index + 1} is missing its icon at ${label} viewport`);
    if (row.display === "none" || row.visibility === "hidden" || row.iconWidth <= 0 || row.iconHeight <= 0) {
      throw new Error(`Skill row ${row.index + 1} icon is not visibly laid out at ${label} viewport`);
    }

    const tolerance = 0.5;
    const contained =
      row.iconLeft >= row.rowLeft - tolerance &&
      row.iconRight <= row.rowRight + tolerance &&
      row.iconTop >= row.rowTop - tolerance &&
      row.iconBottom <= row.rowBottom + tolerance;

    if (!contained) {
      throw new Error(
        `Skill row ${row.index + 1} icon escapes its card at ${label} viewport: ` +
          `icon=(${row.iconLeft},${row.iconTop})-(${row.iconRight},${row.iconBottom}), ` +
          `row=(${row.rowLeft},${row.rowTop})-(${row.rowRight},${row.rowBottom})`
      );
    }
  }
}

try {
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelectorAll("#projectGrid .reveal-target").length === 23);
  await page.waitForFunction(() => document.querySelectorAll("#experienceList .reveal-target").length === 11);

  const initial = await page.evaluate(() => ({
    projects: document.querySelectorAll("#projectGrid [data-project-id]").length,
    experiences: document.querySelectorAll("#experienceList .timeline-card").length,
    lang: document.documentElement.lang,
    theme: document.documentElement.dataset.theme
  }));
  if (initial.projects !== 23) throw new Error(`Expected 23 projects, got ${initial.projects}`);
  if (await page.locator('#projectGrid :is([data-project-id="mcp-graphdb"], [data-project-id="quan"])').count()) {
    throw new Error("A removed project is still showing in the portfolio");
  }
  if (initial.experiences !== 11) throw new Error(`Expected 11 experience entries, got ${initial.experiences}`);

  const experienceSpan = await page.evaluate(() => ({
    overviewCount: document.querySelectorAll(".experience-overview").length,
    range: document.querySelector(".experience-span__range")?.textContent?.trim() || "",
    count: document.querySelector(".experience-span__count")?.textContent?.trim() || "",
    display: document.querySelector(".experience-span") ? getComputedStyle(document.querySelector(".experience-span")).display : "none"
  }));
  if (experienceSpan.overviewCount !== 0) throw new Error("Complex Experience overview timeline still exists");
  if (experienceSpan.range !== "2012–Present") throw new Error(`Unexpected Experience career span: ${experienceSpan.range}`);
  if (experienceSpan.count !== "11 roles") throw new Error(`Unexpected Experience role count: ${experienceSpan.count}`);
  if (experienceSpan.display === "none") throw new Error("Experience career span is hidden on desktop");

  const recruiterOverview = await page.evaluate(() => ({
    trustItems: document.querySelectorAll(".trust-strip .trust-item").length,
    journeySteps: document.querySelectorAll(".journey-track .journey-step").length,
    journeyTitle: document.querySelector(".journey-heading h2")?.textContent?.trim() || "",
    openExperience: document.querySelectorAll("#experienceList .experience-card[open]").length
  }));
  if (recruiterOverview.trustItems !== 5) throw new Error(`Expected 5 recruiter trust signals, got ${recruiterOverview.trustItems}`);
  if (recruiterOverview.journeySteps !== 5) throw new Error(`Expected 5 journey steps, got ${recruiterOverview.journeySteps}`);
  if (!recruiterOverview.journeyTitle.includes("engineering fundamentals")) throw new Error(`Unexpected journey title: ${recruiterOverview.journeyTitle}`);
  if (recruiterOverview.openExperience !== 0) throw new Error(`Experience should be collapsed by default, found ${recruiterOverview.openExperience} open cards`);

  const currentFreelance = await page.evaluate(() => ({
    title: document.querySelector("#experienceList .experience-step:first-child h3")?.textContent?.trim() || "",
    period: document.querySelector("#experienceList .experience-step:first-child .experience-period")?.textContent?.trim() || "",
    projectSnkr: document.querySelectorAll('[data-project-id="snkr-psa-automation"]').length,
    projectX: document.querySelectorAll('[data-project-id="x-media-downloader"]').length,
    skillsText: document.querySelector("#skills")?.textContent || ""
  }));
  if (!currentFreelance.title.includes("Independent AI & Software Engineer")) throw new Error(`Unexpected newest freelance role: ${currentFreelance.title}`);
  if (!currentFreelance.period.includes("Nov 2025")) throw new Error(`Unexpected freelance timeline period: ${currentFreelance.period}`);
  if (currentFreelance.projectSnkr !== 1) throw new Error("SNKR / PSA automation project is missing");
  if (currentFreelance.projectX !== 0) throw new Error("Retired X Media Downloader is still rendered");
  for (const requiredSkill of ["Neo4j", "Chroma", "Chainlit", "OpenCV", "GS1 UDI", "Backtrader", "Shioaji", "Vue 3", "Node.js / Express", "Telegram Bot", "OAuth", "Playwright"]) {
    if (!currentFreelance.skillsText.includes(requiredSkill)) throw new Error(`Updated Skills section is missing ${requiredSkill}`);
  }
  if (fs.existsSync(path.join(repoRoot, "assets/data/projects/x-media-downloader.json"))) throw new Error("Retired X Media Downloader source file still exists");
  if (fs.existsSync(path.join(repoRoot, "assets/images/project-x-downloader.webp"))) throw new Error("Retired X Media Downloader image still exists");

  if (initial.lang !== "en") throw new Error(`Expected initial lang=en, got ${initial.lang}`);
  if (initial.theme !== "light") throw new Error(`Expected initial theme=light, got ${initial.theme}`);

  const desktopExperienceTimeline = await page.evaluate(() => {
    const timeline = document.getElementById("experienceList");
    const steps = Array.from(document.querySelectorAll("#experienceList .experience-step"));
    if (!timeline) return { valid: false, steps: [] };
    const timelineRect = timeline.getBoundingClientRect();
    const axisX = timelineRect.left + timelineRect.width / 2;
    return {
      valid: true,
      axisX,
      steps: steps.map((step, index) => {
        const card = step.querySelector(".experience-card");
        const dot = step.querySelector(".experience-dot");
        const period = step.querySelector(".experience-period");
        const cardRect = card?.getBoundingClientRect();
        const dotRect = dot?.getBoundingClientRect();
        return {
          index,
          cardLeft: cardRect?.left ?? 0,
          cardRight: cardRect?.right ?? 0,
          dotCenter: dotRect ? dotRect.left + dotRect.width / 2 : 0,
          period: period?.textContent?.trim() || ""
        };
      })
    };
  });
  if (!desktopExperienceTimeline.valid) throw new Error("Experience timeline is missing");
  if (desktopExperienceTimeline.steps.length !== 11) throw new Error(`Expected 11 Experience timeline steps, got ${desktopExperienceTimeline.steps.length}`);
  for (const step of desktopExperienceTimeline.steps) {
    if (!step.period) throw new Error(`Experience step ${step.index + 1} is missing its period marker`);
    if (Math.abs(step.dotCenter - desktopExperienceTimeline.axisX) > 1.5) {
      throw new Error(`Experience step ${step.index + 1} dot is not centered on the desktop axis`);
    }
    if (step.index % 2 === 0 && step.cardRight >= desktopExperienceTimeline.axisX) {
      throw new Error(`Experience step ${step.index + 1} should be on the left side of the desktop axis`);
    }
    if (step.index % 2 === 1 && step.cardLeft <= desktopExperienceTimeline.axisX) {
      throw new Error(`Experience step ${step.index + 1} should be on the right side of the desktop axis`);
    }
  }

  const marqueeStructure = await page.evaluate(() => ({
    primaryItems: document.querySelectorAll('.affiliation-marquee__group:not([aria-hidden="true"]) .affiliation-item').length,
    duplicateItems: document.querySelectorAll('.affiliation-marquee__group[aria-hidden="true"] .affiliation-item').length,
    duplicateHidden: document.querySelector('.affiliation-marquee__group[aria-hidden="true"]')?.getAttribute("aria-hidden"),
    animationName: document.querySelector('.affiliation-marquee__track')
      ? getComputedStyle(document.querySelector('.affiliation-marquee__track')).animationName
      : null
  }));
  if (marqueeStructure.primaryItems !== 6) throw new Error(`Expected 6 primary affiliation items, got ${marqueeStructure.primaryItems}`);
  if (marqueeStructure.duplicateItems !== 6) throw new Error(`Expected 6 duplicate affiliation items, got ${marqueeStructure.duplicateItems}`);
  if (marqueeStructure.duplicateHidden !== "true") throw new Error("Duplicate affiliation group is not aria-hidden");
  const heraklionLogo = page.locator('.affiliation-marquee__group:not([aria-hidden="true"]) img[alt="HERAKLION"]');
  if (await heraklionLogo.count() !== 1) throw new Error("Official HERAKLION logo is missing from the primary affiliation group");
  const heraklionSrc = await heraklionLogo.getAttribute("src");
  if (heraklionSrc !== "assets/images/logo-heraklion.gif") throw new Error(`Unexpected HERAKLION logo source: ${heraklionSrc}`);

  const emiLogo = page.locator('.affiliation-marquee__group:not([aria-hidden="true"]) img[alt="Fraunhofer EMI"]');
  if (await emiLogo.count() !== 1) throw new Error("Official Fraunhofer EMI logo is missing from the primary affiliation group");
  const emiSrc = await emiLogo.getAttribute("src");
  if (emiSrc !== "assets/images/logo-emi.png") throw new Error(`Unexpected Fraunhofer EMI logo source: ${emiSrc}`);
  if (marqueeStructure.animationName !== "affiliation-marquee-right") {
    throw new Error(`Unexpected affiliation marquee animation: ${marqueeStructure.animationName}`);
  }

  const marqueeXBefore = await page.locator('.affiliation-marquee__track').evaluate((element) => element.getBoundingClientRect().x);
  await page.waitForTimeout(300);
  const marqueeXAfter = await page.locator('.affiliation-marquee__track').evaluate((element) => element.getBoundingClientRect().x);
  if (marqueeXAfter <= marqueeXBefore) {
    throw new Error(`Affiliation marquee is not moving right: before=${marqueeXBefore}, after=${marqueeXAfter}`);
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  const reducedMotion = await page.evaluate(() => ({
    animationName: getComputedStyle(document.querySelector('.affiliation-marquee__track')).animationName,
    duplicateDisplay: getComputedStyle(document.querySelector('.affiliation-marquee__group[aria-hidden="true"]')).display
  }));
  if (reducedMotion.animationName !== "none") throw new Error("Affiliation marquee does not stop for reduced-motion users");
  if (reducedMotion.duplicateDisplay !== "none") throw new Error("Reduced-motion mode still renders the duplicate marquee group");
  await page.emulateMedia({ reducedMotion: "no-preference" });

  if (await page.locator("[data-affiliation-scale]").count() !== 0) throw new Error("Affiliation scale slider still exists after freezing the design");
  if (await page.locator("[data-affiliation-scale-reset]").count() !== 0) throw new Error("Affiliation scale reset still exists after freezing the design");

  const affiliationLogos = page.locator(".affiliation-marquee img");
  if (await affiliationLogos.count() !== 12) throw new Error(`Expected 12 affiliation logo nodes, got ${await affiliationLogos.count()}`);
  const logoLoadingModes = await affiliationLogos.evaluateAll((images) => images.map((image) => image.getAttribute("loading")));
  if (logoLoadingModes.some((mode) => mode !== "eager")) throw new Error(`Affiliation logos are not all eager-loaded: ${logoLoadingModes.join(",")}`);
  await page.waitForFunction(() => Array.from(document.querySelectorAll(".affiliation-marquee img")).every((image) => image.complete && image.naturalWidth > 0));

  const desktopAffiliationMetrics = await page.evaluate(() => {
    const item = document.querySelector('.affiliation-marquee__group:not([aria-hidden="true"]) .affiliation-item');
    const image = item?.querySelector("img");
    const track = document.querySelector(".affiliation-marquee__track");
    return {
      itemHeight: item ? Number.parseFloat(getComputedStyle(item).height) : 0,
      logoMaxHeight: image ? Number.parseFloat(getComputedStyle(image).maxHeight) : 0,
      duration: track ? Number.parseFloat(getComputedStyle(track).animationDuration) : 0
    };
  });
  if (Math.abs(desktopAffiliationMetrics.itemHeight - 123.2) > 0.6) throw new Error(`Unexpected fixed desktop affiliation height: ${desktopAffiliationMetrics.itemHeight}`);
  if (Math.abs(desktopAffiliationMetrics.logoMaxHeight - 67.2) > 0.6) throw new Error(`Unexpected fixed desktop logo max-height: ${desktopAffiliationMetrics.logoMaxHeight}`);
  if (Math.abs(desktopAffiliationMetrics.duration - 58.8) > 0.2) throw new Error(`Unexpected fixed desktop marquee duration: ${desktopAffiliationMetrics.duration}`);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileExperienceTimeline = await page.evaluate(() => {
    const timeline = document.getElementById("experienceList");
    const steps = Array.from(document.querySelectorAll("#experienceList .experience-step"));
    if (!timeline) return { valid: false, steps: [], overflow: true };
    const timelineRect = timeline.getBoundingClientRect();
    const axisX = timelineRect.left + 10;
    return {
      valid: true,
      axisX,
      viewportWidth: window.innerWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      steps: steps.map((step, index) => {
        const card = step.querySelector(".experience-card");
        const dot = step.querySelector(".experience-dot");
        const cardRect = card?.getBoundingClientRect();
        const dotRect = dot?.getBoundingClientRect();
        return {
          index,
          cardLeft: cardRect?.left ?? 0,
          cardRight: cardRect?.right ?? 0,
          dotCenter: dotRect ? dotRect.left + dotRect.width / 2 : 0
        };
      })
    };
  });
  if (!mobileExperienceTimeline.valid) throw new Error("Mobile Experience timeline is missing");
  if (mobileExperienceTimeline.overflow) throw new Error("Mobile Experience timeline causes horizontal overflow");
  const mobileExperienceSpan = await page.evaluate(() => ({
    display: document.querySelector(".experience-span") ? getComputedStyle(document.querySelector(".experience-span")).display : "none",
    right: document.querySelector(".experience-span")?.getBoundingClientRect().right || 0,
    viewport: window.innerWidth
  }));
  if (mobileExperienceSpan.display === "none") throw new Error("Experience career span is hidden on mobile");
  if (mobileExperienceSpan.right > mobileExperienceSpan.viewport + 1) throw new Error("Experience career span escapes the mobile viewport");

  for (const viewport of [{ width: 320, height: 650 }, { width: 390, height: 844 }, { width: 667, height: 320 }]) {
    await page.setViewportSize(viewport);
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
    await page.waitForFunction(() => window.scrollY > 1000);

    const controls = await page.evaluate(() => {
      const header = document.querySelector(".site-header");
      const language = header.querySelector(".mobile-lang-pill").getBoundingClientRect();
      const menu = header.querySelector(".mobile-menu-toggle").getBoundingClientRect();
      const brand = header.querySelector(".brand").getBoundingClientRect();
      return {
        contained: language.left >= brand.right && language.right <= menu.left && menu.right <= window.innerWidth,
        pinned: menu.top >= 0 && menu.bottom <= 120 && language.top >= 0 && language.bottom <= 120,
        count: [...header.querySelectorAll('[role="switch"]')].filter(button => button.getClientRects().length).length
      };
    });
    if (!controls.pinned || !controls.contained || controls.count !== 1) {
      throw new Error(`Mobile language switch or Menu is obstructed after scrolling at ${viewport.width}px`);
    }

    await page.click(".mobile-menu-toggle");
    const menuBottom = await page.locator(".site-header").evaluate(header => header.getBoundingClientRect().bottom);
    if (menuBottom > viewport.height) throw new Error(`Open menu runs past the viewport at ${viewport.width}px`);
    await page.keyboard.press("Escape");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.click(".mobile-lang-pill");
  await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
  const quickZhJourney = await page.locator('.journey-heading [data-i18n="journey.eyebrow"]').textContent();
  if (quickZhJourney?.trim() !== "我的旅程") throw new Error(`Mobile quick language switch did not translate journey: ${quickZhJourney}`);
  await page.click(".mobile-lang-pill");
  await page.waitForFunction(() => document.documentElement.lang === "en");
  await page.click(".mobile-menu-toggle");
  await page.click('.site-nav a[href="#projects"]');
  await page.waitForURL(url => url.hash === "#projects", { timeout: 5000 });
  await page.waitForFunction(() => {
    const header = document.querySelector(".site-header");
    const heading = document.querySelector("#projects h2").getBoundingClientRect();
    return document.activeElement.id === "projects"
      && header.querySelector(".mobile-menu-toggle").getAttribute("aria-expanded") === "false"
      && header.querySelector('[aria-current="location"]')?.hash === "#projects"
      && heading.top >= header.getBoundingClientRect().bottom
      && heading.bottom < window.innerHeight;
  });
  for (const step of mobileExperienceTimeline.steps) {
    if (Math.abs(step.dotCenter - mobileExperienceTimeline.axisX) > 1.5) {
      throw new Error(`Experience step ${step.index + 1} dot is not aligned to the mobile left axis`);
    }
    if (step.cardLeft <= mobileExperienceTimeline.axisX) {
      throw new Error(`Experience step ${step.index + 1} card is not to the right of the mobile axis`);
    }
    if (step.cardRight > mobileExperienceTimeline.viewportWidth + 1) {
      throw new Error(`Experience step ${step.index + 1} card escapes the mobile viewport`);
    }
  }

  const mobileAffiliationMetrics = await page.evaluate(() => {
    const item = document.querySelector('.affiliation-marquee__group:not([aria-hidden="true"]) .affiliation-item');
    const image = item?.querySelector("img");
    const track = document.querySelector(".affiliation-marquee__track");
    return {
      itemHeight: item ? Number.parseFloat(getComputedStyle(item).height) : 0,
      logoMaxHeight: image ? Number.parseFloat(getComputedStyle(image).maxHeight) : 0,
      duration: track ? Number.parseFloat(getComputedStyle(track).animationDuration) : 0
    };
  });
  if (Math.abs(mobileAffiliationMetrics.itemHeight - 100.8) > 0.6) throw new Error(`Unexpected fixed mobile affiliation height: ${mobileAffiliationMetrics.itemHeight}`);
  if (Math.abs(mobileAffiliationMetrics.logoMaxHeight - 53.2) > 0.6) throw new Error(`Unexpected fixed mobile logo max-height: ${mobileAffiliationMetrics.logoMaxHeight}`);
  if (Math.abs(mobileAffiliationMetrics.duration - 53.2) > 0.2) throw new Error(`Unexpected fixed mobile marquee duration: ${mobileAffiliationMetrics.duration}`);
  await page.setViewportSize({ width: 1440, height: 1000 });

  await assertSkillIconsContained("desktop");

  const firstProject = page.locator("#projectGrid [data-project-id]").first();
  await firstProject.evaluate((element) => element.scrollIntoView({ block: "start", inline: "nearest" }));
  await page.waitForTimeout(100);
  await firstProject.locator("summary").click();
  await page.waitForFunction(() => document.querySelector("#projectGrid [data-project-id]")?.open === true);

  const expandedProject = await firstProject.evaluate((element) => {
    const caseBody = element.querySelector(".project-case-body");
    const header = document.querySelector(".site-header");
    if (!caseBody || !header) return { valid: false };

    const caseRect = caseBody.getBoundingClientRect();
    const headerRect = header.getBoundingClientRect();
    const style = getComputedStyle(caseBody);
    return {
      valid: true,
      open: element.open,
      caseTop: caseRect.top,
      caseWidth: caseRect.width,
      caseHeight: caseRect.height,
      headerBottom: headerRect.bottom,
      display: style.display,
      visibility: style.visibility
    };
  });

  if (await firstProject.getAttribute("data-project-id") !== "production-copilot") {
    throw new Error("The Production Planning Copilot should lead the project grid");
  }
  if (!expandedProject.valid) throw new Error("Project case-study or sticky header element is missing");
  if (!expandedProject.open) throw new Error("First project did not enter the open state");
  if (expandedProject.display === "none" || expandedProject.visibility === "hidden") {
    throw new Error("Expanded project case-study is not visible");
  }
  if (expandedProject.caseWidth <= 0 || expandedProject.caseHeight <= 0) {
    throw new Error("Expanded project case-study has no visible layout box");
  }
  if (expandedProject.caseTop < expandedProject.headerBottom) {
    throw new Error(
      `Sticky navbar overlaps expanded project content: caseTop=${expandedProject.caseTop}, headerBottom=${expandedProject.headerBottom}`
    );
  }

  await page.click(".theme-toggle");
  await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");

  const desktopLanguageSwitch = page.locator(".desktop-language-switch");
  await desktopLanguageSwitch.evaluate(button => button.focus({ preventScroll: true }));
  await page.keyboard.press("Space");
  await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
  await page.waitForFunction(() => document.querySelectorAll("#projectGrid .reveal-target").length === 23);

  await page.waitForFunction(() => document.querySelector('[data-project-id="production-copilot"]')?.open);

  if (await desktopLanguageSwitch.getAttribute("aria-checked") !== "true") {
    throw new Error("Desktop language switch does not indicate the selected language");
  }

  for (const width of [1181, 1240, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const controlsFit = await page.evaluate(() => {
      const rect = (selector) => document.querySelector(selector).getBoundingClientRect();
      const nav = [...document.querySelectorAll(".site-nav a")].map(link => link.getBoundingClientRect());
      return rect(".brand").right <= nav[0].left
        && nav.at(-1).right <= rect(".header-actions a").left
        && rect(".header-actions a").right <= rect(".desktop-language-switch").left
        && rect(".desktop-language-switch").right <= rect(".theme-toggle").left
        && rect(".desktop-language-switch").width > 0
        && rect(".mobile-lang-pill").width === 0
        && rect(".theme-toggle").right <= window.innerWidth;
    });
    if (!controlsFit) throw new Error(`Desktop header controls overlap or appear out of order at ${width}px`);
  }

  const translatedTitle = await page.locator("#projectGrid [data-project-id] h3").first().textContent();
  if (!translatedTitle?.trim()) throw new Error("Translated project title is empty after switching to zh");

  const translatedAffiliationTitle = await page.locator('.signature-copy [data-i18n="hero.aside.title"]').textContent();
  if (translatedAffiliationTitle?.trim() !== "跨研究與產業經歷") {
    throw new Error(`Unexpected translated affiliation heading: ${translatedAffiliationTitle}`);
  }

  const translatedFreelance = await page.locator("#experienceList .experience-step:first-child h3").textContent();
  if (!translatedFreelance?.includes("獨立 AI 與軟體工程師")) throw new Error(`Freelance role did not translate to zh: ${translatedFreelance}`);
  const translatedExperienceCount = await page.locator(".experience-span__count").textContent();
  if (translatedExperienceCount?.trim() !== "11 段經歷") throw new Error(`Unexpected translated Experience count: ${translatedExperienceCount}`);
  const translatedExperienceRange = await page.locator(".experience-span__range").textContent();
  if (translatedExperienceRange?.trim() !== "2012–目前") throw new Error(`Unexpected translated Experience range: ${translatedExperienceRange}`);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);
  await assertSkillIconsContained("mobile");

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.lang === "zh-Hant");
  if (await page.locator("html").getAttribute("data-theme") !== "dark") {
    throw new Error("Portfolio theme did not persist after reload");
  }

  const desktopSwitchPosition = await page.locator(".desktop-language-switch").boundingBox();
  await page.mouse.click(desktopSwitchPosition.x + desktopSwitchPosition.width / 2, desktopSwitchPosition.y + desktopSwitchPosition.height / 2);
  await page.waitForFunction(() => document.documentElement.lang === "en");
  await page.click(".theme-toggle");
  await page.waitForFunction(() => document.documentElement.dataset.theme === "light");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.click(".mobile-menu-toggle");
  await page.waitForFunction(() => document.querySelector(".mobile-menu-toggle")?.getAttribute("aria-expanded") === "true");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.querySelector(".mobile-menu-toggle")?.getAttribute("aria-expanded") === "false");
  const menuFocusRestored = await page.evaluate(() => document.activeElement === document.querySelector(".mobile-menu-toggle"));
  if (!menuFocusRestored) throw new Error("Mobile menu did not restore focus after Escape");

  const version = page.locator(".footer-version");
  await version.waitFor({ state: "visible" });
  const release = JSON.parse(fs.readFileSync(path.join(repoRoot, "package.json"), "utf8")).version;
  if (await version.locator("code").textContent() !== `v${release}`) {
    throw new Error("Footer version does not match the portfolio release");
  }
  if (await version.evaluate(badge => badge.closest("a") !== null)) {
    throw new Error("Footer version must be plain text");
  }

  for (const language of ["en", "zh"]) {
    await page.setViewportSize({ width: 390, height: 844 });
    const languageSwitch = page.locator(".mobile-lang-pill");
    if (await languageSwitch.getAttribute("aria-checked") !== String(language === "zh")) {
      await languageSwitch.click();
    }
    const label = language === "en" ? "Version" : "版本";
    await page.waitForFunction(expected => document.querySelector('[data-i18n="footer.version"]').textContent === expected, label);

    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      const layout = await page.evaluate(() => {
        const footer = document.getElementById("footer");
        const labels = footer.querySelectorAll(".footer-tagline, .footer-nav a span, .footer-resumes a span, .footer-copyright, .footer-version code");
        const wrapping = [...labels].some(label => {
          const range = document.createRange();
          range.selectNodeContents(label);
          const lines = [...range.getClientRects()].filter(rect => rect.width > 0).map(rect => Math.round(rect.top));
          return Math.max(...lines) - Math.min(...lines) > 3;
        });
        const resumes = footer.querySelector(".footer-resumes").getBoundingClientRect();
        const meta = footer.querySelector(".footer-meta").getBoundingClientRect();
        return {
          wrapping,
          overflow: footer.scrollWidth > footer.clientWidth,
          alignmentOffset: Math.abs((resumes.top + resumes.bottom) - (meta.top + meta.bottom)) / 2
        };
      });
      if (layout.wrapping || layout.overflow || (width === 1280 && layout.alignmentOffset > 1)) {
        throw new Error(`Footer lines are misaligned at ${width}px in ${language}: ${JSON.stringify(layout)}`);
      }
    }
  }

  const sectionPage = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce"
  });
  await sectionPage.addInitScript(() => {
    if (!localStorage.getItem("site-lang")) localStorage.setItem("site-lang", "zh");
  });
  const testOrigin = `http://127.0.0.1:${port}`;
  await sectionPage.route(url => url.origin !== testOrigin, route => route.abort());
  await sectionPage.goto(`${testOrigin}/#projects`, { waitUntil: "domcontentloaded" });
  await sectionPage.evaluate(() => document.fonts.ready.then(() => undefined));
  const readProjectsHeadingTop = async (language) => {
    await sectionPage.waitForFunction(expected => {
      const role = document.querySelector("#experienceList .experience-step:first-child h3")?.textContent;
      return document.documentElement.lang === expected
        && role?.includes(expected === "zh-Hant" ? "獨立 AI 與軟體工程師" : "Independent AI");
    }, language);
    await sectionPage.evaluate(() => new Promise(resolve => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    }));
    const position = await sectionPage.evaluate(() => {
      const heading = document.querySelector("#projects h2").getBoundingClientRect();
      const header = document.querySelector(".site-header").getBoundingClientRect();
      return { headingTop: heading.top, headingBottom: heading.bottom, headerBottom: header.bottom, height: window.innerHeight };
    });
    if (position.headingTop < position.headerBottom || position.headingBottom >= position.height) {
      throw new Error(`Projects heading is outside the visible area in ${language}: ${JSON.stringify(position)}`);
    }
    return position.headingTop;
  };
  const initialHeadingTop = await readProjectsHeadingTop("zh-Hant");
  for (const language of ["en", "zh"]) {
    const button = sectionPage.locator(".desktop-language-switch");
    await button.evaluate(option => option.focus({ preventScroll: true }));
    await sectionPage.keyboard.press("Space");
    const headingTop = await readProjectsHeadingTop(language === "zh" ? "zh-Hant" : "en");
    if (Math.abs(initialHeadingTop - headingTop) > 64) {
      throw new Error(`Desktop language switch moved the Projects heading from ${initialHeadingTop} to ${headingTop}`);
    }
  }
  const search = sectionPage.getByRole("searchbox", { name: "搜尋專案" });
  const resultCount = sectionPage.locator("#projectResultCount");
  const visibleProjects = sectionPage.locator("#projectGrid > details:not([hidden])");
  await search.fill("XOR");
  if (await visibleProjects.count() !== 1 || await visibleProjects.first().getAttribute("data-project-id") !== "xor") {
    throw new Error("Project search did not find the English acronym on the Chinese catalog");
  }
  if ((await resultCount.textContent()).trim() !== "顯示 1／23 個專案") {
    throw new Error("Project search count is not localized");
  }
  await sectionPage.locator('[data-filter="web"]').click();
  if (await visibleProjects.count() !== 0 || !await sectionPage.locator("#projectEmpty").isVisible()) {
    throw new Error("An incompatible category and query did not show an empty state");
  }
  await sectionPage.getByRole("button", { name: "清除搜尋與篩選" }).click();
  if (await visibleProjects.count() !== 23 || await search.inputValue() !== "") {
    throw new Error("Clearing the project search and category did not restore the full catalog");
  }
  await search.fill("no-matching-project");
  await sectionPage.locator('[data-featured-case][href="#case-chatbot"]').click();
  await sectionPage.waitForFunction(() => {
    const card = document.getElementById("case-chatbot");
    return card?.open && !card.hidden && document.activeElement === card.querySelector("summary");
  });
  if (new URL(sectionPage.url()).hash !== "#case-chatbot") {
    throw new Error("The featured case did not set a shareable hash");
  }
  await sectionPage.reload({ waitUntil: "domcontentloaded" });
  await sectionPage.waitForFunction(() => {
    const card = document.getElementById("case-chatbot");
    const header = document.querySelector(".site-header");
    return card?.open && card.getBoundingClientRect().top > header.getBoundingClientRect().bottom;
  });
  await sectionPage.close();

  if (pageErrors.length) throw new Error(`Browser page errors:\n${pageErrors.join("\n")}`);
  if (consoleErrors.length) throw new Error(`Browser console errors:\n${consoleErrors.join("\n")}`);

  console.log(
    `Runtime smoke passed: ${initial.projects} projects, ${initial.experiences} experience entries, affiliation marquee rightward/reduced-motion-safe, skill icons contained at desktop/mobile, expanded project clear of sticky navbar, persisted theme and language, mobile menu focus, bilingual footer alignment and version, no browser errors.`
  );
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
