document.documentElement.classList.add("js");

(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("nav-links");
  const navLinks = [...navList.querySelectorAll('a[href^="#"]')];
  const toTop = document.querySelector(".to-top");

  /* Year */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Mobile menu */
  const closeMenu = () => {
    navList.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };
  toggle.addEventListener("click", () => {
    const open = navList.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  navList.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  /* Header: solid after scrolling, hides on scroll down, shows on scroll up */
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    const goingDown = y > lastY && y > 400 && !navList.classList.contains("open");
    header.classList.toggle("hide", goingDown);
    toTop.classList.toggle("show", y > 700);
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Active nav link follows the section in view */
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* Reveal on scroll */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* Menu category tabs */
  const tabs = document.querySelectorAll(".menu-tabs .tab");
  const items = document.querySelectorAll(".menu-item");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", String(on));
      });
      items.forEach((item, i) => {
        const show = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !show);
        item.classList.remove("fade-in");
        if (show) {
          void item.offsetWidth; // restart animation
          item.style.animationDelay = (i % 8) * 40 + "ms";
          item.classList.add("fade-in");
        }
      });
    });
  });

  /* If an image fails to load, show a soft placeholder instead of a broken icon */
  document.querySelectorAll(".menu-img img").forEach((img) => {
    img.addEventListener("error", () => { img.style.visibility = "hidden"; }, { once: true });
  });
})();
