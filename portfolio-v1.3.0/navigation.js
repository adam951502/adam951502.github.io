export function createNavigationController() {
  const header = document.querySelector(".release-header");
  const sections = [...document.querySelectorAll("main > .section[id]")];
  const menus = [...document.querySelectorAll(".site-nav, .mobile-dock")].map(menu => {
    const links = [...menu.querySelectorAll("a[href^='#']")];
    return { links, byTarget: new Map(links.map(link => [link.hash.slice(1), link])) };
  });
  const resume = document.querySelector(".resume-menu");
  const resumeButton = resume.querySelector("summary");
  const backToTop = document.getElementById("backToTop");
  const footer = document.querySelector(".footer");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function activationLine() {
    return header.getBoundingClientRect().bottom + 44;
  }

  function handleScroll() {
    header.classList.toggle("scrolled", window.scrollY > 10);
    const line = activationLine();
    backToTop.hidden = window.scrollY < 260 || footer.getBoundingClientRect().top < innerHeight;
    for (const { links, byTarget } of menus) {
      let active = byTarget.get("hero");
      for (const section of sections) {
        if (section.getBoundingClientRect().top > line) break;
        const id = section.id === "selected-work" ? "projects" : section.id;
        active = byTarget.get(id) || active;
      }
      for (const link of links) {
        const selected = link === active;
        link.classList.toggle("active", selected);
        if (selected) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }

  function preserveSectionPosition() {
    if (window.scrollY === 0) return;
    let anchor = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > activationLine()) break;
      anchor = section;
    }
    const originalTop = anchor.getBoundingClientRect().top;
    return () => {
      const offset = anchor.getBoundingClientRect().top - originalTop;
      if (offset) window.scrollBy({ top: offset, behavior: "instant" });
      handleScroll();
    };
  }

  function restoreInitialSection(hash) {
    const section = document.getElementById(hash.slice(1));
    if (sections.includes(section)) section.scrollIntoView({ block: "start", behavior: "instant" });
  }

  function bind() {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
    });
    document.addEventListener("click", event => {
      if (!resume.contains(event.target)) resume.open = false;
    });
    resume.addEventListener("focusout", event => {
      if (!resume.contains(event.relatedTarget)) resume.open = false;
    });
    resume.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !resume.open) return;
      resume.open = false;
      resumeButton.focus();
    });
  }

  return { bind, handleScroll, preserveSectionPosition, restoreInitialSection };
}
