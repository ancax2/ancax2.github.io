(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    document.documentElement.classList.add("js-animate");
  }
  const progress = document.querySelector(".progress span");
  const reveals = document.querySelectorAll("[data-reveal]");
  const navLinks = [...document.querySelectorAll(".nav a")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const nearBottom = () =>
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;

  const updateProgress = () => {
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }
    if (nearBottom() && sections.length) {
      setActive(sections[sections.length - 1].id);
    }
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = (link.getAttribute("href") || "").slice(1);
      if (id) setActive(id);
    });
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        if (nearBottom()) {
          setActive(sections[sections.length - 1].id);
          return;
        }
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((section) => spy.observe(section));
  }
})();

(() => {
  if (!document.documentElement.classList.contains("iphone-safari")) return;

  const rail = document.querySelector(".rail");
  if (!rail) return;

  const mobile = window.matchMedia("(max-width: 960px)");
  const edgeGap = 16;

  const updateRailPin = () => {
    if (!mobile.matches) {
      rail.classList.remove("is-clear-of-bottom");
      return;
    }
    const clearOfBottom = rail.getBoundingClientRect().bottom < window.innerHeight - edgeGap;
    rail.classList.toggle("is-clear-of-bottom", clearOfBottom);
  };

  updateRailPin();
  window.addEventListener("scroll", updateRailPin, { passive: true });
  window.addEventListener("resize", updateRailPin);
  if (mobile.addEventListener) mobile.addEventListener("change", updateRailPin);
})();
