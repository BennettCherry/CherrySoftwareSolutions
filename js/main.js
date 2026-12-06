// Cherry Software Solutions — page enhancements

(function () {
  "use strict";

  // Nav shadow once the page is scrolled
  const nav = document.querySelector(".site-nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll-reveal (skipped when the user prefers reduced motion)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Active nav-link highlighting as sections scroll into view
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) =>
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
          );
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Contact form: submit to Formspree in the background and show the result inline
  const form = document.querySelector(".contact-form");
  const status = form && form.querySelector(".form-status");
  const button = form && form.querySelector('button[type="submit"]');

  if (form && status && button) {
    const showStatus = (message, isError) => {
      status.textContent = message;
      status.classList.toggle("error", isError);
      status.hidden = false;
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      button.disabled = true;
      button.textContent = "Sending…";

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Request failed: " + response.status);
        form.reset();
        showStatus("Thanks, your message has been sent. We'll be in touch soon.", false);
      } catch (error) {
        showStatus(
          "Sorry, something went wrong. Please email us directly at info@cherrysoftwaresolutions.com.",
          true
        );
      } finally {
        button.disabled = false;
        button.textContent = "Send Message";
      }
    });
  }
})();
