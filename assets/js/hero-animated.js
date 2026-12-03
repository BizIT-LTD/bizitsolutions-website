(function () {
  var hero = document.querySelector(".hero-animated");
  if (!hero) return;

  // Size the hero to fill the viewport beneath the actual header height.
  function setHeaderHeight() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var h = header.getBoundingClientRect().height;
    if (h > 0) {
      hero.style.setProperty("--header-h", h + "px");
    }
  }
  setHeaderHeight();
  window.addEventListener("resize", setHeaderHeight);

  // With reduced motion the CSS shows the finished, static scene; there is
  // nothing to start or pause.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // ---- Single entrance: the copy block and service orbs settle once ----
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      hero.classList.add("hero-animate-start");
    });
  });

  // If focus lands inside the hero while the entrance is still moving,
  // jump straight to the finished position so the focus ring appears on
  // content that is in place.
  hero.addEventListener("focusin", function () {
    hero.classList.add("hero-animate-start", "hero-content-instant");
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        hero.classList.remove("hero-content-instant");
      });
    });
  });

  // Pause the drifting orbs and ring when the tab is hidden or the hero is
  // scrolled out of view; the entrance is never replayed.
  var heroIsVisible = true;

  function updatePaused() {
    hero.classList.toggle("hero-paused", document.hidden || !heroIsVisible);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        heroIsVisible = entries[entries.length - 1].isIntersecting;
        updatePaused();
      },
      { threshold: 0 }
    ).observe(hero);
  }

  document.addEventListener("visibilitychange", updatePaused);
})();
