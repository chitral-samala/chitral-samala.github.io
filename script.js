
"use strict";

/* ========================================
   SCROLL-REVEAL ANIMATIONS
   ======================================== */

document.addEventListener("DOMContentLoaded", function () {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  /* Respect visitor accessibility preferences */

  if (reducedMotion.matches) {
    return;
  }

  /* Homepage entrance animation */

  if (document.body.classList.contains("homepage")) {
    document.body.classList.add("home-entrance");
  }

  /* Check browser compatibility */

  if (!("IntersectionObserver" in window)) {
    return;
  }

  /* Select content for scroll-reveal animations */

  const revealElements = document.querySelectorAll(
    ".strengths-section, " +
    ".about-section, " +
    ".mentorship-flyer, " +
    ".mentorship-contact, " +
    ".research-entry, " +
    ".research-closing, " +
    ".project-entry"
  );

  /* Reveal each element when it enters the viewport */

  const observer = new IntersectionObserver(
    function (entries) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0,
      rootMargin: "0px 0px -12px 0px"
    }
  );

  /* Animate only content below the initial viewport */

  revealElements.forEach(function (element) {

    const position = element.getBoundingClientRect();

    if (position.top >= window.innerHeight) {

      element.classList.add("scroll-reveal");
      observer.observe(element);

      /* Keep keyboard navigation accessible */

      element.addEventListener("focusin", function () {
        element.classList.add("is-visible");
        observer.unobserve(element);
      });

    }

  });

  /* Respond to changes in reduced-motion preferences */

  reducedMotion.addEventListener("change", function (event) {

    if (event.matches) {

      document.body.classList.remove("home-entrance");

      revealElements.forEach(function (element) {
        element.classList.add("is-visible");
      });

      observer.disconnect();

    }

  });

});
