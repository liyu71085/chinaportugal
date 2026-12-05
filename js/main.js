/* RUC × UC Joint Research Center — shared behaviors */
(function () {
  "use strict";

  /* ---------- generative line art ---------- */
  var C = { r: "#AE0B2A", g: "#41695B", au: "#B49A70", w: "#F6F2EA", b: "#263846", rs: "#C74E63" };

  function ribbon(color, o) {
    o = o || {};
    var n = o.n || 26, w = o.w || 800, h = o.h || 600;
    var y0 = o.y0 != null ? o.y0 : 90, spread = o.spread != null ? o.spread : 300;
    var a1 = o.a1 != null ? o.a1 : -170, a2 = o.a2 != null ? o.a2 : 190, a3 = o.a3 != null ? o.a3 : -70;
    var paths = "";
    for (var i = 0; i < n; i++) {
      var t = n === 1 ? 0 : i / (n - 1);
      var y = y0 + spread * t;
      var f = 0.72 + 0.55 * Math.sin(t * Math.PI);
      var op = Math.min(0.95, (0.16 + 0.62 * Math.sin(t * Math.PI)) * (o.om || 1)).toFixed(2);
      paths += '<path d="M -80 ' + y.toFixed(1) +
        " C " + (w * 0.3).toFixed(0) + " " + (y + a1 * f).toFixed(1) +
        " " + (w * 0.62).toFixed(0) + " " + (y + a2 * f).toFixed(1) +
        " " + (w + 80) + " " + (y + a3 * f).toFixed(1) +
        '" fill="none" stroke="' + color + '" stroke-width="' + (o.sw || 1.1) + '" opacity="' + op + '"/>';
    }
    return '<svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="' + (o.par || "xMidYMid slice") + '" xmlns="http://www.w3.org/2000/svg">' + paths + "</svg>";
  }

  function fan(color, corner, o) {
    o = o || {};
    var w = o.w || 200, h = o.h || 110;
    var cx = corner === "left" ? 0 : w, cy = h + 12;
    var circles = "";
    for (var r = o.r0 || 26; r < (o.rmax || 170); r += o.step || 9) {
      var op = (0.75 - (r / (o.rmax || 170)) * 0.55).toFixed(2);
      circles += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="1" opacity="' + op + '"/>';
    }
    return '<svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' + circles + "</svg>";
  }

  function eduArc() {
    var lines = "";
    for (var i = 0; i < 5; i++) {
      var x = 18 + i * 13;
      lines += '<path d="M ' + x + ' -10 C ' + (x + 46) + ' 110 ' + (x + 46) + ' 330 ' + x + ' 450" fill="none" stroke="#F6F2EA" stroke-width="1" opacity="' + (0.4 - i * 0.06).toFixed(2) + '"/>';
    }
    return '<svg viewBox="0 0 120 440" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M0,0 H72 C112,110 112,330 72,440 H0 Z" fill="' + C.r + '"/>' +
      '<path d="M0,0 H40 C76,110 76,330 40,440 H0 Z" fill="' + C.r + '" opacity=".55"/>' + lines + "</svg>";
  }

  function footWave() {
    var p = "";
    for (var i = 0; i < 12; i++) {
      var y = 18 + i * 5.5;
      var col = i < 7 ? C.au : C.rs;
      p += '<path d="M0 ' + y + " C 360 " + (y - 26) + " 760 " + (y + 30) + " 1440 " + (y - 12) + '" fill="none" stroke="' + col + '" stroke-width="1" opacity="' + (0.5 - i * 0.03).toFixed(2) + '"/>';
    }
    return '<svg viewBox="0 0 1440 90" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' + p + "</svg>";
  }

  function mountWaves() {
    document.querySelectorAll("[data-wave]").forEach(function (el) {
      if (el.dataset.mounted) return;
      el.dataset.mounted = "1";
      var k = el.getAttribute("data-wave");
      if (k === "hero") {
        el.innerHTML =
          '<div class="w1" style="position:absolute;inset:-6% -4%;transform:rotate(-16deg)">' + ribbon(C.r, { n: 34, y0: 60, spread: 330, a1: -190, a2: 210, a3: -90, om: 1.1 }) + "</div>" +
          '<div class="w2" style="position:absolute;inset:16% -10% -16% -4%;transform:rotate(6deg)">' + ribbon(C.g, { n: 20, y0: 110, spread: 280, a1: 170, a2: -210, a3: 90, sw: 1.15, om: 1.05 }) + "</div>";
      } else if (k === "ph") {
        el.innerHTML =
          '<div style="position:absolute;inset:-10%;transform:rotate(-12deg)">' + ribbon(C.r, { n: 20, y0: 40, spread: 200, sw: 1 }) + "</div>" +
          '<div style="position:absolute;inset:24% -6% -16% 10%;transform:rotate(7deg)">' + ribbon(C.g, { n: 12, y0: 90, spread: 170, a1: 140, a2: -160, a3: 60, sw: 1.05, om: 1.05 }) + "</div>";
      } else if (k === "fan-r") { el.innerHTML = fan(C.r, el.dataset.corner || "right"); }
      else if (k === "fan-g") { el.innerHTML = fan(C.g, el.dataset.corner || "right"); }
      else if (k === "fan-au") { el.innerHTML = fan(C.au, el.dataset.corner || "right"); }
      else if (k === "fan-b") { el.innerHTML = fan(C.b, el.dataset.corner || "right"); }
      else if (k === "mini-r") { el.innerHTML = ribbon(C.r, { n: 12, w: 400, h: 90, y0: 26, spread: 52, a1: -34, a2: 40, a3: -16, sw: 1, par: "none" }); }
      else if (k === "mini-g") { el.innerHTML = ribbon(C.g, { n: 12, w: 400, h: 90, y0: 26, spread: 52, a1: 34, a2: -40, a3: 16, sw: 1, par: "none" }); }
      else if (k === "mini-au") { el.innerHTML = ribbon(C.au, { n: 12, w: 400, h: 90, y0: 26, spread: 52, a1: -30, a2: 36, a3: -14, sw: 1, par: "none" }); }
      else if (k === "mini-b") { el.innerHTML = ribbon(C.b, { n: 12, w: 400, h: 90, y0: 26, spread: 52, a1: 30, a2: -36, a3: 14, sw: 1, par: "none" }); }
      else if (k === "edu-arc") { el.innerHTML = eduArc(); }
      else if (k === "foot") { el.innerHTML = footWave(); }
      else if (k === "cta") {
        el.innerHTML = '<div style="position:absolute;inset:-40% -10%;transform:rotate(-8deg)">' + ribbon("#FFFFFF", { n: 22, y0: 140, spread: 300, sw: 1 }) + "</div>";
      }
    });
  }

  /* ---------- i18n ---------- */
  var LANGS = ["en", "pt", "zh"];
  var HTML_LANG = { en: "en", pt: "pt", zh: "zh-CN" };

  function getLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.indexOf(q) >= 0) return q;
    var s = null;
    try { s = localStorage.getItem("cp-lang"); } catch (e) {}
    if (s && LANGS.indexOf(s) >= 0) return s;
    return "en";
  }

  function applyLang(lang) {
    var dict = (window.I18N && window.I18N[lang]) || {};
    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-alt");
      if (dict[k] != null) el.setAttribute("alt", dict[k]);
    });
    var tk = document.body.getAttribute("data-titlekey");
    if (tk && dict[tk]) document.title = dict[tk];
    document.querySelectorAll(".langs button[data-lang]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("cp-lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function initLangs() {
    document.querySelectorAll(".langs button[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
    applyLang(getLang());
  }

  /* ---------- header / nav ---------- */
  function initHeader() {
    var head = document.querySelector(".site-head");
    var onScroll = function () { head.classList.toggle("scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var syncHead = function () {
      var tb = head.querySelector(".topbar"), nr = head.querySelector(".navrow");
      var nrh = nr ? nr.offsetHeight : 0;
      document.documentElement.style.setProperty("--head-h", ((tb ? tb.scrollHeight : 0) + nrh + 1) + "px");
      document.documentElement.style.setProperty("--head-h-s", (nrh + 1) + "px");
    };
    var headRaf = 0;
    window.addEventListener("resize", function () { cancelAnimationFrame(headRaf); headRaf = requestAnimationFrame(syncHead); });
    document.addEventListener("langchange", syncHead);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHead);
    syncHead();

    var page = document.body.getAttribute("data-page");
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("on", a.getAttribute("data-nav") === page);
    });

    var burger = document.querySelector(".burger");
    var panel = document.querySelector(".mobile-panel");
    if (burger && panel) {
      burger.addEventListener("click", function () {
        var open = panel.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      panel.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          panel.classList.remove("open");
          burger.classList.remove("open");
          document.body.style.overflow = "";
        });
      });
    }
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".rv").forEach(function (el) { el.classList.add("on"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });
  }

  /* ---------- gentle hero parallax ---------- */
  function initParallax() {
    var art = document.querySelector(".hero-art");
    var drifts = [].slice.call(document.querySelectorAll("[data-drift]"));
    if ((!art && !drifts.length) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 700);
        if (art) art.style.transform = "translateY(" + (y * 0.12).toFixed(1) + "px)";
        drifts.forEach(function (el) {
          var host = el.parentElement.getBoundingClientRect();
          var p = Math.max(0, -host.top);
          var c = parseFloat(el.getAttribute("data-drift")) || 0;
          el.style.transform = "translateY(" + Math.min(p * c, 180).toFixed(1) + "px)";
        });
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- news articles ---------- */
  function initArticles() {
    document.querySelectorAll(".article").forEach(function (art) {
      var head = art.querySelector(".article-head");
      var btn = art.querySelector(".article-toggle");
      if (!head) return;
      var toggle = function () {
        var open = art.classList.toggle("open");
        if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
      };
      head.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        toggle();
      });
      head.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
    });

    var btns = document.querySelectorAll(".fbtn[data-f]");
    if (btns.length) {
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          btns.forEach(function (x) { x.classList.toggle("on", x === b); });
          var f = b.getAttribute("data-f");
          document.querySelectorAll(".article[data-cat]").forEach(function (a) {
            var show = f === "all" || a.getAttribute("data-cat") === f;
            a.style.display = show ? "" : "none";
          });
        });
      });
    }
  }

  /* ---------- education scrollspy ---------- */
  function initSpy() {
    var links = document.querySelectorAll(".edu-side a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("on"); });
          var a = map[en.target.id];
          if (a) a.classList.add("on");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  /* ---------- scholarship deadline countdown ---------- */
  function initCountdown() {
    var el = document.getElementById("countdown");
    if (!el) return;
    var deadline = new Date(el.getAttribute("data-deadline")).getTime();
    var cells = {
      d: el.querySelector("[data-cd='d']"),
      h: el.querySelector("[data-cd='h']"),
      m: el.querySelector("[data-cd='m']"),
      s: el.querySelector("[data-cd='s']")
    };
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var tick = function () {
      var diff = Math.max(0, deadline - Date.now());
      var d = Math.floor(diff / 86400000);
      var h = Math.floor(diff / 3600000) % 24;
      var m = Math.floor(diff / 60000) % 60;
      var s = Math.floor(diff / 1000) % 60;
      if (cells.d) cells.d.textContent = d;
      if (cells.h) cells.h.textContent = pad(h);
      if (cells.m) cells.m.textContent = pad(m);
      if (cells.s) cells.s.textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- portal stat count-up ---------- */
  function initCountup() {
    var els = document.querySelectorAll("[data-countup]");
    if (!els.length) return;
    var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var run = function (el) {
      var target = parseInt(el.getAttribute("data-countup"), 10) || 0;
      if (reduced || !("requestAnimationFrame" in window)) { el.textContent = fmt(target); return; }
      var t0 = null;
      var step = function (ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1400);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { io.unobserve(en.target); run(en.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    mountWaves();
    initLangs();
    initHeader();
    initReveal();
    initParallax();
    initArticles();
    initSpy();
    initCountdown();
    initCountup();
    var y = document.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  });
})();