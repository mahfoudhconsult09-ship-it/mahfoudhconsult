/* Interaction layer: magnetic buttons, card spotlight, mouse tilt, scroll reveal, shrinking nav, custom cursor,
   smooth scrolling (Lenis) and back-to-top. Everything is skipped for touch screens or reduced motion where noted. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, win = window;
  var fine = matchMedia("(pointer:fine)").matches, rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var topbar = doc.querySelector(".top"), btt = doc.getElementById("to-top");
  function all(s) { return Array.prototype.slice.call(doc.querySelectorAll(s)); }

  // 9. smooth scrolling
  var lenis = null;
  if (fine && !rm && win.Lenis) {
    try {
      lenis = new win.Lenis({ lerp: 0.1, wheelMultiplier: 1 }); root.classList.add("lenis");
      (function raf(t) { lenis.raf(t); win.requestAnimationFrame(raf); })(0);
      doc.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
        var id = a.getAttribute("href"); if (id.length < 2) return;
        var t = doc.querySelector(id); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -70 });
      });
    } catch (e) { lenis = null; }
  }

  // 5 + 10. nav shrink with frosted glass, back to top
  function onScroll() {
    var y = win.pageYOffset;
    if (topbar) topbar.classList.toggle("scrolled", y > 40);
    if (btt) btt.classList.toggle("show", y > 700);
  }
  win.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (btt) btt.addEventListener("click", function () {
    if (lenis) lenis.scrollTo(0); else win.scrollTo({ top: 0, behavior: rm ? "auto" : "smooth" });
  });

  // 4. scroll reveal, once
  if (!rm && "IntersectionObserver" in win) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var t = e.target; t.classList.add("rv-in"); io.unobserve(t); setTimeout(function () { t.classList.remove("rv", "rv-in"); t.style.removeProperty("--rd"); }, 1500); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    all(".head,.principle,.log li,.steps li,.testimonial,.facts div,.cta-band,.chips,.form .field,.lay-panel").forEach(function (el) {
      if (el.closest(".lay")) return;
      var r = el.getBoundingClientRect(); if (r.top < win.innerHeight * 0.95) return;
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--rd", Math.min(idx, 5) * 70 + "ms"); el.classList.add("rv"); io.observe(el);
    });
  }

  if (!fine || rm) return;

  // 1. magnetic buttons
  all(".btn,.as-btn,.to-top").forEach(function (b) {
    b.addEventListener("pointermove", function (e) {
      var r = b.getBoundingClientRect();
      b.style.transition = "transform .12s ease-out";
      b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.36).toFixed(1) + "px)";
    });
    b.addEventListener("pointerleave", function () {
      b.style.transition = "transform .55s cubic-bezier(.34,1.56,.64,1)"; b.style.transform = "";
    });
  });

  // 2. cursor spotlight on card borders
  var lit = all(".card,.testimonial,.principle"), pend = null, px = 0, py = 0;
  function light() {
    pend = null;
    lit.forEach(function (c) {
      var r = c.getBoundingClientRect();
      var dx = Math.max(r.left - px, 0, px - r.right), dy = Math.max(r.top - py, 0, py - r.bottom), d = Math.sqrt(dx * dx + dy * dy);
      c.style.setProperty("--cx", (px - r.left).toFixed(0) + "px"); c.style.setProperty("--cy", (py - r.top).toFixed(0) + "px");
      c.style.setProperty("--near", d < 260 ? (1 - d / 260).toFixed(2) : "0");
    });
  }
  doc.addEventListener("pointermove", function (e) { px = e.clientX; py = e.clientY; if (!pend) pend = win.requestAnimationFrame(light); }, { passive: true });

  // 3. tilt cards that lean with the mouse
  all(".tilt").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty("--ry", (x * 12).toFixed(2) + "deg"); c.style.setProperty("--rx", (-y * 9).toFixed(2) + "deg");
    });
    c.addEventListener("pointerleave", function () { c.style.setProperty("--ry", "0deg"); c.style.setProperty("--rx", "0deg"); });
  });

  // 8. custom cursor (the system cursor stays on text fields)
  var dot = doc.createElement("div"), ring = doc.createElement("div");
  dot.className = "cur-dot"; ring.className = "cur-ring"; dot.setAttribute("aria-hidden", "true"); ring.setAttribute("aria-hidden", "true");
  doc.body.appendChild(ring); doc.body.appendChild(dot); root.classList.add("cc");
  var mx = -100, my = -100, rx = -100, ry = -100, scale = 1, shown = false;
  doc.addEventListener("pointermove", function (e) {
    mx = e.clientX; my = e.clientY;
    if (!shown) { shown = true; dot.style.opacity = ring.style.opacity = 1; rx = mx; ry = my; }
    var t = e.target.closest ? e.target.closest("a,button,summary,[role=button],.card,.chip,select") : null;
    var txt = e.target.closest ? e.target.closest("input,textarea") : null;
    scale = t ? 1.9 : 1; ring.classList.toggle("link", !!t);
    dot.style.opacity = ring.style.opacity = txt ? 0 : 1;
  }, { passive: true });
  root.addEventListener("pointerleave", function () { dot.style.opacity = ring.style.opacity = 0; shown = false; });
  (function loop() {
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    dot.style.transform = "translate3d(" + mx + "px," + my + "px,0) translate(-50%,-50%)";
    ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0) translate(-50%,-50%) scale(" + scale + ")";
    win.requestAnimationFrame(loop);
  })();
})();
