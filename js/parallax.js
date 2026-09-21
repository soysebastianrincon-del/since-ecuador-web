/**
 * SINCE MARKETING - Parallax del CTA (#parallaxCta)
 *
 * Antes vivia inline en _layouts/default.html: se repetia en el HTML de cada
 * pagina (no cacheable) y el listener de scroll no era passive ni estaba
 * limitado a un frame, asi que corria en el hilo principal en cada evento de
 * scroll. Aqui: passive + requestAnimationFrame (un solo calculo por frame,
 * no por evento) y respeta prefers-reduced-motion.
 */
(function () {
  "use strict";

  var parallaxCta = document.getElementById("parallaxCta");
  if (!parallaxCta) return;

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  var ticking = false;

  function updateParallax() {
    ticking = false;

    var ctaRect = parallaxCta.getBoundingClientRect();
    if (ctaRect.top < window.innerHeight && ctaRect.bottom > 0) {
      var scrolled = window.pageYOffset;
      var ctaTop = parallaxCta.offsetTop;
      var offset = (scrolled - ctaTop) * -0.5;
      parallaxCta.style.setProperty("--parallax-y", offset + "px");
    }
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    },
    { passive: true },
  );
})();
