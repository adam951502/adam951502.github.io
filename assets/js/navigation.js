import { createMobileMenuController } from "./mobile-menu.js";

export function createNavigationController({ prefersReducedMotion, closeLanguageMenu }) {
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
  const brandLink = document.querySelector(".brand");
  const backToTop = document.getElementById("backToTop");
  const siteHeader = document.querySelector(".site-header");
  const siteFooter = document.querySelector(".footer");
  const mobileMenuController = createMobileMenuController({ closeLanguageMenu });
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
      if (target.getBoundingClientRect().top <= 180) activeLink = link;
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

  return { bind, closeMobileMenu, handleScroll, highlightSection };
}
