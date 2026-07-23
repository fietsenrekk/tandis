/* Tandis — core progressive enhancement. The site is fully usable without this file. */
(function () {
  "use strict";
  var d = document, root = d.documentElement, T = window.TANDIS || {};

  /* signal that JS-driven motion may prepare elements (CSS keys off html.has-motion) */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) root.classList.add("has-motion");

  /* ---- header scrolled state ---- */
  var header = d.querySelector(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- mobile menu ---- */
  var toggle = d.querySelector(".menu-toggle");
  var menu = d.getElementById("mobile-menu");
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      d.body.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", function () {
      setMenu(menu.hidden);
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }

  /* ---- current page marker ---- */
  var here = location.pathname.replace(/index\.html$/, "");
  d.querySelectorAll(".site-nav a, .mobile-menu a").forEach(function (a) {
    var path = a.pathname.replace(/index\.html$/, "");
    if (path === here && a.pathname !== "/") a.setAttribute("aria-current", "page");
  });

  /* ---- booking CTA instrumentation (the one number that matters) ---- */
  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-booking]");
    if (b && T.track) T.track("booking_cta_click", { location: b.getAttribute("data-loc") || "unknown" });
  });

  /* ---- reveals ---- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-inview"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    d.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* ---- click-to-load map (no third-party request before consent-by-action) ---- */
  d.querySelectorAll(".map-facade[data-map-src]").forEach(function (f) {
    var btn = f.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var iframe = d.createElement("iframe");
      iframe.src = f.getAttribute("data-map-src");
      iframe.title = "Kaart: Lange Gasthuisstraat 3, 2000 Antwerpen (Google Maps)";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      f.appendChild(iframe);
      var inner = f.querySelector(".map-facade-inner");
      if (inner) inner.remove();
      if (T.track) T.track("map_load", {});
    });
  });

  /* ---- honest "nu open" indicator ---- */
  d.querySelectorAll("[data-open-now]").forEach(function (el) {
    var hours = (T.HOURS || {})[new Date().getDay()];
    var now = new Date(); var h = now.getHours() + now.getMinutes() / 60;
    var open = Array.isArray(hours) && h >= hours[0] && h < hours[1];
    el.classList.toggle("is-open", open);
    var next = "";
    if (open) {
      next = "Nu open · tot " + hours[1] + ":00 vandaag";
    } else {
      next = "Nu gesloten";
      for (var i = 1; i <= 7; i++) {
        var day = (now.getDay() + i) % 7, hh = (T.HOURS || {})[day];
        if (Array.isArray(hh)) {
          var names = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
          next += " · opnieuw open " + (i === 1 ? "morgen" : names[day]) + " om " + ("0" + hh[0]).slice(-2) + ":00";
          break;
        }
      }
    }
    el.textContent = next;
  });

  /* ---- lazy ambient video: loads only when visible, never on save-data/reduced-motion ---- */
  var saveData = navigator.connection && navigator.connection.saveData;
  d.querySelectorAll("video[data-lazy-video]").forEach(function (v) {
    if (reduceMotion || saveData || !("IntersectionObserver" in window)) return; // poster stays
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          if (!v.src) {
            v.src = window.innerWidth < 700 ? v.getAttribute("data-src-narrow") : v.getAttribute("data-src-wide");
          }
          v.play().catch(function () {});
        } else if (v.src) {
          v.pause();
        }
      });
    }, { rootMargin: "120px" });
    vio.observe(v);
  });

  /* ---- footer year ---- */
  d.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---- deferred motion layer: GSAP choreography + WebGL hero, capable devices only ---- */
  var wantsGL = !reduceMotion &&
    !(navigator.deviceMemory && navigator.deviceMemory < 4) &&
    window.matchMedia("(min-width: 700px)").matches;
  var stage = d.querySelector(".hero-stage");
  if (stage && wantsGL) {
    var loadGL = function () {
      var s = d.createElement("script");
      s.type = "module";
      s.src = (d.body.getAttribute("data-root") || "") + "assets/js/hero-orbit.js";
      d.body.appendChild(s);
    };
    if ("requestIdleCallback" in window) requestIdleCallback(loadGL, { timeout: 3000 });
    else setTimeout(loadGL, 1500);
  }
  if (!reduceMotion) {
    var loadMotion = function () {
      var rootPath = d.body.getAttribute("data-root") || "";
      var g = d.createElement("script");
      g.src = rootPath + "assets/js/gsap.min.js";
      g.onload = function () {
        var st = d.createElement("script");
        st.src = rootPath + "assets/js/ScrollTrigger.min.js";
        st.onload = function () {
          var m = d.createElement("script");
          m.src = rootPath + "assets/js/motion.js";
          d.body.appendChild(m);
        };
        d.body.appendChild(st);
      };
      d.body.appendChild(g);
    };
    if (d.readyState === "complete") loadMotion();
    else window.addEventListener("load", loadMotion, { once: true });
  }
})();
