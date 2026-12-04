import { setSafeTranslatedMarkup } from "./shared.js";

export function createI18nController({ onApply = async () => {}, beforeSwitch, i18nBasePath = "./assets/i18n", pageTitleKey = "page.title" } = {}) {
  const availableLangs = ["en", "zh"];
  const fallbackLang = "en";
  const langStorageKey = "site-lang";
  const translationsCache = {};

  const languageSwitches = document.querySelectorAll(".language-switch");
  let latestRequest = 0;

  let currentLang = detectLanguage();
  let requestedLang = currentLang;
  let currentTranslate = (key) => key;

  function detectLanguage() {
    const stored = localStorage.getItem(langStorageKey);
    return stored && availableLangs.includes(stored) ? stored : fallbackLang;
  }

  async function loadTranslations(lang) {
    if (translationsCache[lang]) return translationsCache[lang];
    try {
      const response = await fetch(`${i18nBasePath}/${lang}.json`, { cache: "no-cache" });
      if (!response.ok) throw new Error(`Failed to load ${lang}`);
      const data = await response.json();
      translationsCache[lang] = data;
      return data;
    } catch (error) {
      console.warn(`i18n: unable to load ${lang}`, error);
      return null;
    }
  }

  async function applyTranslations(lang = currentLang, { interactive = false } = {}) {
    const request = ++latestRequest;
    const resolvedLang = availableLangs.includes(lang) ? lang : fallbackLang;
    requestedLang = resolvedLang;
    const primary = (await loadTranslations(resolvedLang)) || {};
    const fallbackDict = resolvedLang === fallbackLang ? primary : (await loadTranslations(fallbackLang)) || {};
    if (request !== latestRequest) return false;

    const restorePosition = interactive ? beforeSwitch?.() : undefined;
    currentLang = resolvedLang;
    localStorage.setItem(langStorageKey, currentLang);
    document.documentElement.lang = currentLang === "zh" ? "zh-Hant" : currentLang;

    const translateFn = (key) => primary[key] ?? fallbackDict[key] ?? "";
    currentTranslate = translateFn;

    const pageTitle = translateFn(pageTitleKey);
    if (pageTitle) document.title = pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (!key) return;
      const value = translateFn(key);
      if (!value) return;
      if (element.dataset.i18nHtml === "true") setSafeTranslatedMarkup(element, value);
      else element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      const value = key ? translateFn(key) : "";
      if (value) element.setAttribute("aria-label", value);
    });

    languageSwitches.forEach((button) => {
      button.setAttribute("aria-checked", String(currentLang === "zh"));
    });

    await onApply({ lang: currentLang, translate: translateFn });
    if (request !== latestRequest) return false;
    restorePosition?.();
    return true;
  }

  function bind() {
    languageSwitches.forEach((button) => {
      button.addEventListener("click", () => {
        void applyTranslations(requestedLang === "en" ? "zh" : "en", { interactive: true });
      });
    });
  }

  return {
    bind,
    applyTranslations,
    getCurrentLang: () => currentLang,
    getTranslate: () => currentTranslate
  };
}
