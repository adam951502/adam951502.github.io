import { createElement, formatIndex } from "../assets/js/shared.js";

export function createProjectsController({ filterButtons, getCurrentLang, registerReveal }) {
  const searchInput = document.getElementById("projectSearch");
  const results = document.getElementById("projectResultCount");
  const clearSearch = document.getElementById("clearSearch");
  const dialog = document.getElementById("caseDialog");
  const dialogContent = document.getElementById("caseDialogContent");
  const previousButton = document.getElementById("casePrevious");
  const nextButton = document.getElementById("caseNext");
  const featuredLinks = Array.from(document.querySelectorAll("[data-featured-case]"));
  let caseCollection = [];
  let caseIndex = 0;
  const resetButton = document.getElementById("projectReset");
  const emptyState = document.getElementById("projectEmpty");
  const tools = searchInput?.closest(".project-tools");
  let translate = () => "";
  let currentProjectFilter = "all";
  let projectCards = [];

  function getProjectContent(project) {
    const lang = getCurrentLang();
    const englishContent = project.content?.en || {};
    const localizedContent = project.content?.[lang] || {};
    return { ...englishContent, ...localizedContent };
  }

  function setFilter(category) {
    currentProjectFilter = category;
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === category;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    applyFilters();
  }

  function normalizeSearch(text) {
    return text.normalize("NFKC").toLowerCase();
  }

  function applyFilters() {
    const query = normalizeSearch(searchInput?.value || "").trim();
    const terms = query ? query.split(/\s+/) : [];
    let count = 0;

    for (const { card, searchText } of projectCards) {
      const categoryMatches = currentProjectFilter === "all" || card.dataset.category === currentProjectFilter;
      const matched = categoryMatches && terms.every(term => searchText.includes(term));
      card.hidden = !matched;
      if (matched) count += 1;
    }

    if (results) {
      const template = translate("projects.search.results") || "Showing {count} of {total} projects";
      const text = template.replace("{count}", count).replace("{total}", projectCards.length);
      if (results.textContent !== text) results.textContent = text;
    }
    clearSearch.hidden = !searchInput.value;
    if (resetButton) resetButton.hidden = !query && currentProjectFilter === "all";
    if (emptyState) emptyState.hidden = count > 0;
  }

  function resetFilters() {
    if (searchInput) searchInput.value = "";
    setFilter("all");
  }

  function showCase(study) {
    const content = getProjectContent(study.project);
    document.getElementById("caseDialogTitle").textContent = content.title;
    document.getElementById("caseDialogDates").textContent = content.dates;
    document.getElementById("caseDialogSummary").textContent = content.summary;
    document.getElementById("caseDialogCategory").textContent = translate(study.project.pillKey);
    dialogContent.replaceChildren(study.renderCase());
    dialogContent.closest(".case-dialog-scroll").scrollTop = 0;
    const onlyCase = caseCollection.length < 2;
    previousButton.disabled = onlyCase;
    nextButton.disabled = onlyCase;
  }

  function openCase(id, collection) {
    const index = collection.findIndex(({ card }) => card.id === id);
    if (index < 0) return false;
    caseCollection = collection;
    caseIndex = index;
    showCase(caseCollection[caseIndex]);
    if (!dialog.open) dialog.showModal();
    return true;
  }

  function openLinkedProject() {
    const id = location.hash.slice(1);
    const study = projectCards.find(({ card }) => card.id === id);
    if (!study) return false;
    if (study.card.hidden) resetFilters();
    study.card.scrollIntoView({ block: "start", behavior: "instant" });
    study.card.querySelector("button").focus({ preventScroll: true });
    return openCase(id, projectCards.filter(({ card }) => !card.hidden));
  }

  function render(projectsData, translateFn) {
    const container = document.getElementById("projectGrid");
    if (!container || !projectsData.length) return;

    translate = translateFn;
    container.replaceChildren();
    projectCards = [];

    projectsData.forEach((project, index) => {
      const content = getProjectContent(project);
      const titleText = content.title || project.id;
      const card = createElement("article", "project card-surface reveal-target release-project");
      card.id = `case-${project.id}`;
      card.dataset.category = project.category;
      card.dataset.projectId = project.id;

      const summary = createElement("div", "project-summary");
      const media = createElement("div", "project-media");
      const image = document.createElement("img");
      image.className = "project-img";
      image.src = project.id === "production-copilot"
        ? "./media/project-production-copilot-v3.webp"
        : "../" + project.image;
      image.alt = `${titleText} — ${translateFn("projects.imageAlt") || "representative project view"}`;
      if (project.imageFit === "contain") {
        image.classList.add("is-contain");
        image.style.objectFit = "contain";
      }
      image.loading = "lazy";
      image.decoding = "async";
      media.appendChild(image);

      const body = createElement("div", "project-summary-body");
      const kicker = createElement("div", "project-kicker");
      const projectIconWrap = createElement("span", "project-card-icon");
      const projectIcon = createElement("i", project.icon || "ri-layout-grid-line");
      projectIcon.setAttribute("aria-hidden", "true");
      projectIconWrap.appendChild(projectIcon);
      const projectIndex = createElement("span", "project-index", formatIndex(index));
      const pill = createElement("span", "pill", translateFn(project.pillKey) || "");
      const status = createElement("span", "project-status", content.status || "");
      kicker.append(projectIconWrap, projectIndex, pill, status);

      const dates = createElement("p", "label project-dates");
      const dateIcon = createElement("i", "ri-calendar-line");
      dateIcon.setAttribute("aria-hidden", "true");
      dates.append(dateIcon, createElement("span", "", content.dates || ""));
      const title = createElement("h3", "", titleText);
      const desc = createElement("p", "project-desc", content.summary || "");

      const chips = project.chips || [];
      const chipsWrap = createElement("div", "chips project-chips");
      chips.forEach((chip, chipIndex) => {
        const className = chipIndex >= 2 ? "chip project-chip-extra" : "chip";
        chipsWrap.appendChild(createElement("span", className, chip));
      });
      if (chips.length > 2) {
        chipsWrap.appendChild(createElement("span", "chip project-chip-count", `+${chips.length - 2}`));
      }

      const summaryAction = createElement("button", "project-summary-action");
      summaryAction.type = "button";
      summaryAction.setAttribute("aria-haspopup", "dialog");
      summaryAction.setAttribute("aria-label", (translateFn("projects.toggle.open") || "Open case study") + " · " + titleText);
      summaryAction.addEventListener("click", () => openCase(card.id, projectCards.filter(({ card }) => !card.hidden)));
      const summaryActionText = createElement(
        "span",
        "project-summary-action-text",
        translateFn("projects.toggle.open") || "Open case study"
      );
      const summaryActionIcon = createElement("i", "ri-arrow-right-up-line");
      summaryActionIcon.setAttribute("aria-hidden", "true");
      summaryAction.append(summaryActionText, summaryActionIcon);

      body.append(kicker, dates, title, desc, chipsWrap, summaryAction);
      summary.append(media, body);

      card.append(summary);
      container.appendChild(card);
      const searchableCopy = Object.values(project.content || {})
        .flatMap(locale => [locale.title, locale.summary, locale.role]);
      const searchText = normalizeSearch([
        project.id, project.category, translateFn(project.pillKey), ...chips, ...searchableCopy
      ].join(" "));
      projectCards.push({ card, project, searchText, renderCase: () => createCaseBody(project, content, titleText, translateFn) });
    });

    for (const button of filterButtons) {
      const category = button.dataset.filter;
      const count = category === "all" ? projectsData.length : projectsData.filter(project => project.category === category).length;
      button.querySelector("[data-project-count]").textContent = count;
    }
    setFilter(currentProjectFilter);
    if (tools) tools.hidden = false;
    registerReveal(container.querySelectorAll(".reveal-target"));
  }

  function createCaseBody(project, content, titleText, translateFn) {
    const caseBody = createElement("div", "project-case-body");
    const meta = createElement("div", "project-case-meta");
    const createIconLabel = (labelKey, fallback, iconClass, className = "project-detail-label") => {
      const label = createElement("p", className);
      const icon = createElement("i", iconClass);
      icon.setAttribute("aria-hidden", "true");
      label.append(icon, createElement("span", "", translateFn(labelKey) || fallback));
      return label;
    };
    const roleBlock = createElement("div", "project-meta-block");
    roleBlock.append(
      createIconLabel("projects.detail.role", "Role & ownership", "ri-user-star-line"),
      createElement("p", "project-meta-value", content.role || "")
    );
    const statusBlock = createElement("div", "project-meta-block");
    statusBlock.append(
      createIconLabel("projects.detail.status", "Status", "ri-checkbox-circle-line"),
      createElement("p", "project-meta-value", content.status || "")
    );
    meta.append(roleBlock, statusBlock);

    const createList = (items, className = "project-detail-list") => {
      const list = createElement("ul", className);
      (items || []).forEach((item) => list.appendChild(createElement("li", "", item)));
      return list;
    };

    const createSection = (labelKey, fallback, iconClass, className = "project-detail-card") => {
      const section = createElement("section", className);
      const heading = createElement("h4", "project-detail-title");
      const icon = createElement("i", iconClass);
      icon.setAttribute("aria-hidden", "true");
      heading.append(icon, createElement("span", "", translateFn(labelKey) || fallback));
      section.appendChild(heading);
      return section;
    };

    const narrativeGrid = createElement("div", "project-narrative-grid");
    const challengeSection = createSection("projects.detail.challenge", "Problem to solve", "ri-question-line");
    challengeSection.appendChild(createElement("p", "", content.challenge || ""));
    const contributionSection = createSection("projects.detail.contribution", "What I built", "ri-hammer-line");
    contributionSection.appendChild(createList(content.contribution));
    const technicalSection = createSection("projects.detail.technical", "Technical implementation", "ri-code-box-line");
    technicalSection.appendChild(createList(content.technical));
    narrativeGrid.append(challengeSection, contributionSection, technicalSection);

    const architectureSection = createSection(
      "projects.detail.architecture",
      "Architecture path",
      "ri-node-tree",
      "project-architecture-section"
    );
    if (project.architectureImage) {
      const architectureFigure = createElement("figure", "project-architecture-figure");
      const architectureImage = document.createElement("img");
      architectureImage.src = "../" + project.architectureImage;
      architectureImage.alt = `${titleText} — ${translateFn("projects.detail.architectureImage") || "technical architecture diagram"}`;
      architectureImage.loading = "lazy";
      architectureImage.decoding = "async";
      architectureFigure.appendChild(architectureImage);
      architectureSection.appendChild(architectureFigure);
    }
    const architectureFlow = createElement("ol", "architecture-flow");
    (content.architecture || []).forEach((step) => {
      const item = createElement("li", "architecture-step");
      item.append(
        createElement("span", "architecture-step-index", formatIndex(architectureFlow.children.length)),
        createElement("strong", "", step.label || ""),
        createElement("p", "", step.detail || "")
      );
      architectureFlow.appendChild(item);
    });
    architectureSection.appendChild(architectureFlow);

    const evidenceGrid = createElement("div", "project-evidence-grid");
    const outcomesSection = createSection("projects.detail.outcomes", "Outcome & evidence", "ri-line-chart-line");
    outcomesSection.appendChild(createList(content.outcomes, "project-outcome-list"));
    evidenceGrid.appendChild(outcomesSection);

    if (project.links && project.links.length) {
      const linksSection = createSection("projects.detail.links", "Project links", "ri-links-line");
      const linksWrap = createElement("div", "project-links");
      project.links.forEach((link) => {
        const url = new URL(link.url, location.href);
        if (!["http:", "https:"].includes(url.protocol)) return;
        const anchor = createElement("a", "project-link");
        anchor.href = url.href;
        anchor.target = "_blank";
        anchor.rel = "noopener";
        const linkIcon = createElement("i", link.icon || "ri-external-link-line");
        linkIcon.setAttribute("aria-hidden", "true");
        anchor.append(linkIcon, createElement("span", "", link.label || "View project"));
        linksWrap.appendChild(anchor);
      });
      linksSection.appendChild(linksWrap);
      if (linksWrap.childElementCount) evidenceGrid.appendChild(linksSection);
    }

    caseBody.append(meta, narrativeGrid, architectureSection, evidenceGrid);
    return caseBody;
  }

  function bind() {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => setFilter(button.dataset.filter || "all"));
    });
    searchInput?.addEventListener("input", applyFilters);
    resetButton?.addEventListener("click", () => {
      resetFilters();
      searchInput?.focus({ preventScroll: true });
    });
    clearSearch.addEventListener("click", () => {
      searchInput.value = "";
      applyFilters();
      searchInput.focus({ preventScroll: true });
    });
    window.addEventListener("hashchange", openLinkedProject);
    featuredLinks.forEach(link => {
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const featured = featuredLinks.map(item => projectCards.find(({ card }) => item.hash === "#" + card.id)).filter(Boolean);
        if (openCase(link.hash.slice(1), featured)) event.preventDefault();
      });
    });

    for (const [button, step] of [[previousButton, -1], [nextButton, 1]]) {
      button.addEventListener("click", () => {
        caseIndex = (caseIndex + step + caseCollection.length) % caseCollection.length;
        showCase(caseCollection[caseIndex]);
      });
    }
    document.getElementById("caseClose").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => dialogContent.replaceChildren());
  }

  return { bind, render, openLinkedProject };
}
