import { createCarouselController } from "../assets/js/carousel.js";
import { createDataStore } from "../assets/js/data.js";
import { renderExperience } from "../assets/js/experience.js";
import { createI18nController } from "../assets/js/i18n.js";
import { createNavigationController } from "./navigation.js";
import { createProjectsController } from "./projects.js";
import { createRevealController } from "../assets/js/shared.js";
import { createThemeController } from "../assets/js/theme.js";

import { copy } from "./copy.js";

const dataPaths = {
  experience: "../assets/data/experience.json",
  projects: "../assets/data/projects.bundle.json"
};
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const licenseButtons = Array.from(document.querySelectorAll("[data-license-filter]"));
const licenseCards = Array.from(document.querySelectorAll("[data-license-category]"));
const licenseCarousel = document.getElementById("licenseCarousel");
const licenseGrid = document.getElementById("licenseGrid");
const licenseViewport = document.querySelector(".license-viewport");
const licensePrev = document.querySelector("[data-license-prev]");
const licenseNext = document.querySelector("[data-license-next]");
const licenseViewToggle = document.querySelector("[data-license-toggle]");
const licenseViewToggleText = document.querySelector("[data-license-toggle-text]");
const licenseDots = document.querySelector("[data-license-dots]");
const themeToggle = document.querySelector(".theme-toggle");
const themeToggleLabel = document.querySelector(".theme-toggle-label");

const dataStore = createDataStore(dataPaths);
const dataReady = dataStore.ensureData();
const revealController = createRevealController({ prefersReducedMotion });
let i18nController;

const themeController = createThemeController({
  root: document.documentElement,
  themeToggle,
  themeToggleLabel,
  getCurrentLang: () => i18nController?.getCurrentLang() || "en"
});

const projectsController = createProjectsController({
  filterButtons,
  getCurrentLang: () => i18nController?.getCurrentLang() || "en",
  registerReveal: revealController.register
});

const carouselController = createCarouselController({
  prefersReducedMotion,
  getTranslate: () => i18nController?.getTranslate() || ((key) => key),
  licenseButtons,
  licenseCards,
  licenseCarousel,
  licenseGrid,
  licenseViewport,
  licensePrev,
  licenseNext,
  licenseViewToggle,
  licenseViewToggleText,
  licenseDots
});

const navigationController = createNavigationController();

const experienceList = document.getElementById("experienceList");
const experienceToggle = document.getElementById("toggleExperience");
let translate = key => key;

function experienceItems() {
  return [...experienceList.querySelectorAll(".experience-card")];
}

function syncExperienceToggle() {
  const items = experienceItems();
  const expanded = items.length > 0 && items.every(item => item.open);
  experienceToggle.hidden = !items.length;
  experienceToggle.setAttribute("aria-expanded", String(expanded));
  experienceToggle.textContent = translate(expanded ? "experience.collapseAll" : "experience.expandAll");
}

experienceList.addEventListener("toggle", syncExperienceToggle, true);
experienceToggle.addEventListener("click", () => {
  const open = experienceToggle.getAttribute("aria-expanded") !== "true";
  experienceItems().forEach(item => { item.open = open; });
  syncExperienceToggle();
});

i18nController = createI18nController({
  i18nBasePath: "../assets/i18n",
  pageTitleKey: null,
  beforeSwitch: navigationController.preserveSectionPosition,
  onApply: async ({ lang, translate: baseTranslate }) => {
    await dataReady;
    if (lang !== i18nController.getCurrentLang()) return;
    const versionCopy = copy[lang];
    translate = key => versionCopy[key] ?? baseTranslate(key);
    const title = baseTranslate("page.title");
    if (title) document.title = title + " (v1.3.0)";

    document.querySelectorAll("[data-i18n], [data-i18n-aria-label]").forEach(node => {
      const text = versionCopy[node.dataset.i18n];
      const label = versionCopy[node.dataset.i18nAriaLabel];
      if (text) node.textContent = text;
      if (label) node.setAttribute("aria-label", label);
    });
    const roleStates = experienceItems().map(item => ({
      open: item.open,
      keyWork: item.querySelector(".inline-details").open
    }));
    const experience = dataStore.getExperienceData();
    if (experience.length) {
      renderExperience({ experienceData: experience, translateFn: translate, registerReveal: revealController.register });
      experienceItems().forEach((item, index) => {
        const previous = roleStates[index];
        if (!previous) return;
        item.open = previous.open;
        item.querySelector(".inline-details").open = previous.keyWork;
      });
    }
    syncExperienceToggle();
    projectsController.render(dataStore.getProjectsData(), translate);
    themeController.setLabel(translate);
    carouselController.refreshLanguage();
  }
});

projectsController.bind();
carouselController.bind();
navigationController.bind();
themeController.bind();
i18nController.bind();

themeController.applyInitial();
carouselController.setFilter("all");
revealController.register();
navigationController.handleScroll();
window.addEventListener("resize", carouselController.handleResize);

const initialHash = window.location.hash;
i18nController.applyTranslations().then(applied => {
  if (applied && initialHash && window.location.hash === initialHash) {
    if (!projectsController.openLinkedProject()) navigationController.restoreInitialSection(initialHash);
  }
  revealController.register();
  navigationController.handleScroll();
});
