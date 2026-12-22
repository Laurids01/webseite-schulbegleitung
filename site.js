/* B & H – Schulbegleitung Hannover · gemeinsame Skripte (Navigation, Animationen) */
(function () {
  'use strict';
  window.__siteReady = true;
  var root = document.documentElement;

  /* ── Formulare: im Hintergrund an Formspree senden ──
     Verlangt Formspree eine Spam-Prüfung (403), wird normal abgeschickt,
     damit keine Nachricht verloren geht. */
  window.sendForm = function (form) {
    /* Leere Felder weglassen, damit die E-Mail kurz bleibt */
    var data = new FormData();
    new FormData(form).forEach(function (v, k) { if (v !== '') data.append(k, v); });
    return fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    }).then(function (res) {
      if (res.ok) return;
      if (res.status === 403) {
        HTMLFormElement.prototype.submit.call(form);
        return new Promise(function () {});
      }
      throw new Error('Status ' + res.status);
    });
  };

  /* ── Seitenübergang: Vorhang auf ───────────────── */
  function arrive() { root.classList.remove('is-leaving'); root.classList.add('is-loaded'); }
  setTimeout(arrive, 180);
  window.addEventListener('pageshow', function (e) { if (e.persisted) arrive(); });

  /* Vorhang zu, dann zur nächsten Seite (über einen echten Link-Klick,
     damit es auch in eingebetteten Ansichten funktioniert) */
  var passThrough = false;
  document.addEventListener('click', function (e) {
    if (passThrough) return;
    var a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    var href = a.getAttribute('href');
    if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
    if (new URL(a.href).pathname === location.pathname) return; /* Sprung auf derselben Seite */
    e.preventDefault();
    root.classList.add('is-leaving');
    setTimeout(function () {
      passThrough = true;
      a.click();
      passThrough = false;
      /* Falls der Wechsel nicht klappt, Seite wieder freigeben */
      setTimeout(function () { root.classList.remove('is-leaving'); }, 2500);
    }, 480);
  });

  /* ── Überschriften in Wörter zerlegen ──────────── */
  function split(el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var inner = document.createElement('span'); inner.textContent = part;
            inner.style.setProperty('--i', i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) { walk(child); }
      });
    })(el);
    el.classList.add('split');
  }
  document.querySelectorAll('.page-header h1, .section-title').forEach(split);

  /* ── Parallaxe im Seitenkopf ───────────────────── */
  var header = document.querySelector('.page-header');
  if (header) {
    var grid = document.createElement('div');
    grid.className = 'page-header-grid';
    header.insertBefore(grid, header.firstChild);
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        header.style.setProperty('--sy', Math.min(window.scrollY, 900));
        ticking = false;
      });
    }, { passive: true });
  }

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
    setTimeout(function () { el.classList.add('is-done'); el.style.removeProperty('--rd'); }, delay + 1300);
  }

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in', 'is-done'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        show(entry.target, Math.min(n++, 8) * 120);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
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
