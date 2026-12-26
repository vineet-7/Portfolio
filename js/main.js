/* ==========================================================================
   VINEET — PORTFOLIO SCRIPT
   Zero-dependency, modular vanilla JavaScript.
   Each feature lives in its own clean init function so it's easy to tweak.
   ========================================================================== */

(() => {
  "use strict";

  // Flag document as JS-enabled so CSS reveal animations only hide elements
  // when JavaScript is active (prevents invisible content if JS fails/blocks).
  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------------
     Optional Contact Form Endpoint:
     Paste your Formspree / Web3Forms endpoint URL here when ready to receive
     real emails, e.g. "https://formspree.io/f/yourFormId".
     Leave empty ("") to keep client-side validation + demo confirmation mode.
     ------------------------------------------------------------------------ */
  const FORM_ENDPOINT = "";

  // Shared toast notification helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    toastEl.setAttribute("aria-hidden", "false");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
      toastEl.setAttribute("aria-hidden", "true");
    }, 3400);
  }

  /* 1. Top Scroll Progress Bar & Sticky Header Border */
  function initScrollChrome() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgressBar");
    let ticking = false;

    function update() {
      const scrollY = window.scrollY;
      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 18);
      }
      if (progressBar) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0;
        progressBar.style.transform = `scaleX(${progress})`;
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    update();
  }

  /* 2. Accessible Mobile Navigation Drawer */
  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    // Close menu after tapping any link inside
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    // Close on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset if viewport widens back to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && menu.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* 3. Active Navigation Highlighting on Scroll */
  function initActiveNavLinks() {
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav__link, .mobile-menu__link");
    if (!sections.length || !links.length || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          links.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
          });
        });
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* 4. Smooth Scroll-Reveal Animations */
  function initRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => {
      // Immediately reveal anything already in or above the viewport
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  /* 5. Subtle Cursor Spotlight Effect on Project Cards */
  function initCardSpotlight() {
    const cards = document.querySelectorAll(".spotlight-card");
    if (!cards.length || !window.matchMedia("(hover: hover)").matches) return;

    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
  }

  /* 6. Interactive Project Category Filter */
  function initProjectFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll("#projectsGrid .project-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";

        buttons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        cards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            card.classList.add("is-visible");
          }
        });
      });
    });
  }

  /* 7. Friendly Handling for Placeholder Links (prevents dead 404 clicks) */
  function initPlaceholderLinks() {
    const links = document.querySelectorAll("[data-placeholder-link]");
    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const label = link.getAttribute("data-placeholder-link") || "Link";
        showToast(
          `Placeholder link for ${label}. Update href in index.html to point to your live URL.`
        );
      });
    });
  }

  /* 8. One-Click Email Copy Button */
  function initCopyEmail() {
    const btn = document.querySelector("[data-copy-email]");
    if (!btn) return;

    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email") || "";
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard.`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* 9. Contact Form Validation & Submission */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const statusEl = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(input, errorEl, message) {
      if (!input || !errorEl) return true;
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", message ? "true" : "false");
      return !message;
    }

    function validateName() {
      const value = nameInput.value.trim();
      if (!value) return setFieldError(nameInput, nameError, "Please enter your name.");
      if (value.length < 2) {
        return setFieldError(nameInput, nameError, "Name must be at least 2 characters.");
      }
      return setFieldError(nameInput, nameError, "");
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      if (!value) return setFieldError(emailInput, emailError, "Please enter your email address.");
      if (!emailRegex.test(value)) {
        return setFieldError(emailInput, emailError, "Please enter a valid email address.");
      }
      return setFieldError(emailInput, emailError, "");
    }

    function validateMessage() {
      const value = messageInput.value.trim();
      if (!value) return setFieldError(messageInput, messageError, "Please write a short message.");
      if (value.length < 10) {
        return setFieldError(
          messageInput,
          messageError,
          "Please include at least 10 characters."
        );
      }
      return setFieldError(messageInput, messageError, "");
    }

    // Clear errors live once a user starts fixing a field
    nameInput.addEventListener("input", () => {
      if (nameInput.getAttribute("aria-invalid") === "true") validateName();
    });
    emailInput.addEventListener("input", () => {
      if (emailInput.getAttribute("aria-invalid") === "true") validateEmail();
    });
    messageInput.addEventListener("input", () => {
      if (messageInput.getAttribute("aria-invalid") === "true") validateMessage();
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      statusEl.textContent = "";
      statusEl.classList.remove("form-status--error");

      const okName = validateName();
      const okEmail = validateEmail();
      const okMessage = validateMessage();

      if (!okName || !okEmail || !okMessage) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (!FORM_ENDPOINT) {
        // Ready-to-deploy client-side validation mode
        const sender = nameInput.value.trim();
        form.reset();
        [nameInput, emailInput, messageInput].forEach((input) =>
          input.setAttribute("aria-invalid", "false")
        );
        statusEl.textContent = `Thanks, ${sender}! Your message passed validation. Connect Formspree, Netlify Forms, or Web3Forms in js/main.js to deliver messages to your inbox.`;
        showToast("Message validated — ready to connect an email endpoint.");
        return;
      }

      // Live submission when FORM_ENDPOINT is set
      submitBtn.disabled = true;
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });

        if (!response.ok) {
          throw new Error("Form submission failed");
        }

        form.reset();
        statusEl.textContent = "Message sent! Thanks for reaching out — I'll get back to you soon.";
        showToast("Message sent successfully.");
      } catch {
        statusEl.classList.add("form-status--error");
        statusEl.textContent =
          "Could not send right now. Please try again or email me directly.";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  /* 10. Dynamic Copyright Year */
  function initCurrentYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // Initialize all modules cleanly
  initScrollChrome();
  initMobileNav();
  initActiveNavLinks();
  initRevealAnimations();
  initCardSpotlight();
  initProjectFilter();
  initPlaceholderLinks();
  initCopyEmail();
  initContactForm();
  initCurrentYear();
})();
