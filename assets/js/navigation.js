import { createMobileMenuController } from "./mobile-menu.js?v=1.0.7";

export function createNavigationController({ prefersReducedMotion }) {
  const sectionActivationLine = 180;
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
  const brandLink = document.querySelector(".brand");
  const backToTop = document.getElementById("backToTop");
  const siteHeader = document.querySelector(".site-header");
  const siteFooter = document.querySelector(".footer");
  const mobileMenuController = createMobileMenuController();
  const { closeMobileMenu } = mobileMenuController;

  const navSections = navLinks
    .map((link) => {
      const selector = link.getAttribute("href");
      if (!selector?.startsWith("#")) return null;
      const target = document.querySelector(selector);
      if (!target) return null;
      return { link, target };
    })
    .filter(Boolean);

  function highlightSection() {
    let activeLink = navSections[0]?.link;

    navSections.forEach(({ link, target }) => {
      if (target.getBoundingClientRect().top <= sectionActivationLine) activeLink = link;
    });

    navLinks.forEach((link) => {
      const isActive = link === activeLink;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function handleScroll() {
    siteHeader?.classList.toggle("scrolled", window.scrollY > 10);
    highlightSection();
    if (backToTop) {
      const footerVisible = siteFooter && siteFooter.getBoundingClientRect().top < window.innerHeight - 12;
      backToTop.hidden = window.scrollY < 260 || footerVisible;
    }
  }

  function preserveSectionPosition() {
    const sections = document.querySelectorAll("main > .section");
    let anchor = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > sectionActivationLine) break;
      anchor = section;
    }
    if (!anchor || window.scrollY === 0) return;

    const initialTop = anchor.getBoundingClientRect().top;
    return () => {
      const offset = anchor.getBoundingClientRect().top - initialTop;
      if (offset) window.scrollBy({ top: offset, behavior: "instant" });
      handleScroll();
    };
  }

  function restoreInitialSection(hash) {
    const section = document.getElementById(hash.slice(1));
    if (section?.matches("main > .section")) {
      section.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  function bind() {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => closeMobileMenu());
    });

    brandLink?.addEventListener("click", () => closeMobileMenu());

    backToTop?.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });

    mobileMenuController.bind();
    window.addEventListener("scroll", handleScroll, { passive: true });
  }

  return { bind, closeMobileMenu, handleScroll, preserveSectionPosition, restoreInitialSection };
}
