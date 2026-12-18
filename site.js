/* B & H – Schulbegleitung Hannover · gemeinsame Skripte (Navigation, Animationen) */
(function () {
  'use strict';
  window.__siteReady = true;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Mobile Navigation ─────────────────────────── */
  var btn = document.getElementById('mobileBtn');
  var links = document.getElementById('navLinks');
  function setMenu(open) {
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  }
  if (btn && links) {
    setMenu(false);
    btn.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', function (e) {
      if (links.classList.contains('open') && !e.target.closest('.nav')) setMenu(false);
    });
  }

  /* ── Navigation beim Scrollen ──────────────────── */
  var navEl = document.querySelector('.nav');
  if (navEl) {
    var onScroll = function () { navEl.classList.toggle('scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ── Zahlen hochzählen ─────────────────────────── */
  function countUp(el) {
    var m = el.textContent.match(/^(.*?)(\d[\d.]*)(.*)$/);
    if (!m) return;
    var target = parseInt(m[2].replace(/\./g, ''), 10);
    var start = null, dur = 1400;
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = m[1] + Math.round(target * eased).toLocaleString('de-DE') + m[3];
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ── Scroll-Einblendungen ──────────────────────────
     Die Liste muss mit dem Abschnitt in style.css übereinstimmen. */
  var REVEAL = '.section-label, .section-title, .section-intro, .fact-card, .team-stat, .path-card, ' +
    '.stats-cta, .cta-band-inner, .calc-wrapper, .quiz-wrapper, .stelle, .leistung-meta, ' +
    '.leistung-content, .faq-card, .team-card, .ap-card, .ap-head, .intro-text > *, .wert, ' +
    '.kontakt-info, .form-card, .legal-block, .footer-top > *';
  var items = document.querySelectorAll(REVEAL);

  function show(el, delay) {
    el.style.setProperty('--rd', delay + 'ms');
    el.classList.add('is-in');
    el.querySelectorAll('[data-countup]').forEach(function (c) {
      if (!reduce) setTimeout(function () { countUp(c); }, delay);
    });
    if (el.matches('[data-countup]') && !reduce) setTimeout(function () { countUp(el); }, delay);
    /* danach gelten wieder die normalen Hover-Übergänge */
    setTimeout(function () { el.classList.add('is-done'); el.style.removeProperty('--rd'); }, delay + 900);
  }

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in', 'is-done'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        show(entry.target, Math.min(n++, 8) * 80);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ── Gehaltsrechner: Betrag kurz hervorheben ───── */
  var slider = document.getElementById('hoursSlider');
  var amount = document.getElementById('monthlyCalc');
  if (slider && amount) {
    slider.addEventListener('input', function () {
      amount.classList.remove('bump');
      void amount.offsetWidth;
      amount.classList.add('bump');
    });
  }

  /* ── FAQ: immer nur eine Antwort geöffnet ──────── */
  var faqs = document.querySelectorAll('details.faq-card');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
