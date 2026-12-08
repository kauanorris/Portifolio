(function () {
  "use strict";

  const HERO_NAME = "Kauã Almeida";

  const REVEAL_SELECTOR = [
    ".section-title",
    ".about-heading > *",
    ".about-text p",
    ".highlights li",
    ".about-code",
    ".timeline-item",
    ".project",
    ".stack-group",
    ".contact-link",
  ].join(", ");
  const REVEAL_STAGGER_MS = 90;
  const REVEAL_MAX_STAGGER_STEPS = 4;

  const COPY_LABEL = { idle: "Copiar celular", done: "Copiado", failed: "Selecione e copie" };
  const COPY_RESET_MS = 2000;

  const supportsObserver = "IntersectionObserver" in window;

  function renderLetters(element, text) {
    [...text].forEach((character, index) => {
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = character === " " ? "\u00a0" : character;
      letter.style.setProperty("--index", index);
      element.appendChild(letter);
    });
  }

  function revealOnScroll() {
    const elements = document.querySelectorAll(REVEAL_SELECTOR);

    elements.forEach((element) => {
      const position = [...element.parentElement.children].indexOf(element);
      element.classList.add("reveal");
      element.style.transitionDelay = `${Math.min(position, REVEAL_MAX_STAGGER_STEPS) * REVEAL_STAGGER_MS}ms`;
    });

    if (!supportsObserver) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    elements.forEach((element) => observer.observe(element));
  }

  function trackScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    let frameRequested = false;

    function update() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
      frameRequested = false;
    }

    window.addEventListener("scroll", () => {
      if (frameRequested) return;
      frameRequested = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function highlightActiveNavLink() {
    if (!supportsObserver) return;

    const linkBySectionId = new Map();
    document.querySelectorAll('.site-nav a[href^="#"]').forEach((link) => {
      linkBySectionId.set(link.hash.slice(1), link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
          linkBySectionId.forEach((link) => link.classList.remove("is-active"));
          linkBySectionId.get(entry.target.id).classList.add("is-active");
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    linkBySectionId.forEach((_, sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    });
  }

  function setupCopyPhone() {
    const button = document.getElementById("copy-phone");
    const label = button.querySelector(".contact-action");

    function showLabel(text, resetAfterMs) {
      label.textContent = text;
      if (resetAfterMs) setTimeout(() => { label.textContent = COPY_LABEL.idle; }, resetAfterMs);
    }

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.phone);
        showLabel(COPY_LABEL.done, COPY_RESET_MS);
      } catch {
        showLabel(COPY_LABEL.failed);
      }
    });
  }

  document.documentElement.classList.add("js");
  renderLetters(document.getElementById("hero-name"), HERO_NAME);
  revealOnScroll();
  trackScrollProgress();
  highlightActiveNavLink();
  setupCopyPhone();
})();