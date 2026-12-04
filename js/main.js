// Lama Ghassan Dreik — Portfolio interactions
(function () {
  'use strict';

  // ---------- Mobile menu ----------
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function closeMenu() {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });

  // ---------- Active nav link while scrolling ----------
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var topbar = document.querySelector('.topbar');
  var tops = [];
  var lastActive = null;
  var ticking = false;
  function measure() {
    tops = sections.map(function (s) { return s ? s.getBoundingClientRect().top + window.scrollY : Infinity; });
  }
  function setActive() {
    ticking = false;
    var y = window.scrollY + 120;
    var current = -1;
    tops.forEach(function (t, i) { if (t <= y) current = i; });
    if (current !== lastActive) {
      links.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
      lastActive = current;
    }
    topbar.classList.toggle('is-scrolled', window.scrollY > 4);
  }
  // Batch scroll work into one update per frame and avoid layout reads while scrolling
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(setActive); }
  }, { passive: true });
  window.addEventListener('resize', function () { measure(); setActive(); });
  window.addEventListener('load', function () { measure(); setActive(); });
  // Lazy images change the page height: re-measure when that happens
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  measure();
  setActive();

  // ---------- Reveal on scroll ----------
  var revealEls = document.querySelectorAll('.section h2, .card, .toc li, .stat, .cert, .table-wrap, .philosophy, .timeline li');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // ---------- Slide carousel ----------
  document.querySelectorAll('.slider').forEach(function (slider) {
    var count = parseInt(slider.getAttribute('data-count'), 10);
    var img = slider.querySelector('.slider__img');
    var cur = slider.querySelector('.slider__cur');
    var i = 1;
    function src(n) { return 'assets/slides/slide-' + (n < 10 ? '0' : '') + n + '.jpg'; }
    function show(n) {
      i = ((n - 1 + count) % count) + 1;
      img.src = src(i);
      img.alt = 'Slide ' + i + ' of ' + count;
      cur.textContent = i;
      // Preload neighbours
      [i + 1, i - 1].forEach(function (k) {
        if (k >= 1 && k <= count) { var p = new Image(); p.src = src(k); }
      });
    }
    slider.querySelector('.slider__btn--prev').addEventListener('click', function () { show(i - 1); });
    slider.querySelector('.slider__btn--next').addEventListener('click', function () { show(i + 1); });
    slider.tabIndex = 0;
    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
    // Swipe on touch screens
    var startX = null;
    slider.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
      startX = null;
    });
  });

  // ---------- Email links ----------
  // mailto: does nothing on devices without a default mail app,
  // so also copy the address and confirm it on screen.
  var toast = document.querySelector('.toast');
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3500);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var address = a.getAttribute('href').replace(/^mailto:/, '').split('?')[0];
      copyText(address).then(function () {
        showToast('Email address copied: ' + address);
      }, function () {
        showToast('Email: ' + address);
      });
    });
  });

  // ---------- Certificate lightbox ----------
  var box = document.querySelector('.lightbox');
  var boxImg = box.querySelector('img');
  var lastFocus = null;
  function openBox(src, alt) {
    lastFocus = document.activeElement;
    boxImg.src = src; boxImg.alt = alt;
    box.hidden = false;
    box.querySelector('.lightbox__close').focus();
    document.body.style.overflow = 'hidden';
  }
  function closeBox() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('[data-full]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openBox(btn.getAttribute('data-full'), btn.querySelector('img').alt);
    });
  });
  box.addEventListener('click', function (e) { if (e.target !== boxImg) closeBox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) closeBox(); });
})();
