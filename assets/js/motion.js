/* Tandis — GSAP choreography. Loaded only when motion is allowed (see main.js).
   Removing this file breaks nothing: base site is fully usable without it. */
(function () {
  "use strict";
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis smooth scroll — fine pointers only, synced to GSAP ticker (one RAF loop) */
  if (window.matchMedia("(pointer: fine)").matches) {
    var s = document.createElement("script");
    s.src = (document.body.getAttribute("data-root") || "") + "assets/js/lenis.min.js";
    s.onload = function () {
      if (!window.Lenis) return;
      var lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    };
    document.body.appendChild(s);
  }

  /* Orbit dividers draw themselves as they enter — the chrome line is the section seam */
  document.querySelectorAll(".orbit-divider path, .footer-orbit path").forEach(function (p) {
    var len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(p, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: p.closest("div"), start: "top 92%", end: "top 45%", scrub: 0.6 }
    });
  });

  /* Hero object: slow breathing float, millimetre pointer parallax, gentle scroll drift.
     The object never spins for the sake of spinning. */
  var stage = document.querySelector(".hero-stage");
  if (stage) {
    var pic = stage.querySelector("picture");
    gsap.to(pic, { y: -8, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(stage, {
      y: 26,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 }
    });
    if (window.matchMedia("(pointer: fine)").matches) {
      var qx = gsap.quickTo(pic, "x", { duration: 0.9, ease: "power2.out" });
      var qr = gsap.quickTo(pic, "rotation", { duration: 1.2, ease: "power2.out" });
      window.addEventListener("pointermove", function (e) {
        var nx = (e.clientX / window.innerWidth) * 2 - 1;
        qx(nx * 7); qr(nx * 0.6);
      }, { passive: true });
    }
  }

})();
