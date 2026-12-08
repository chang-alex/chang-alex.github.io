/* Small, dependency-free enhancements. Every page works without this file. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var qa = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* Appearance toggle ------------------------------------------------------ */
  var themeBtn = d.querySelector('[data-theme-toggle]');
  function themeLabel() {
    if (themeBtn) themeBtn.textContent = root.dataset.theme === 'dark' ? 'Switch to light' : 'Switch to dark';
  }
  themeLabel();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    themeLabel();
  });

  /* Header: hairline on scroll, mobile menu -------------------------------- */
  var header = d.querySelector('.site-header');
  var menuBtn = d.querySelector('.menu-btn');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.textContent = open ? 'Close' : 'Menu';
  }
  menuBtn.addEventListener('click', function () { setMenu(!header.classList.contains('is-open')); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Reveal on scroll ------------------------------------------------------- */
  var reveals = qa('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Interactive previews: pointer position flips through the images --------- */
  qa('[data-preview]').forEach(function (p) {
    var imgs = qa('.preview__img', p), ticks = qa('.preview__ticks i', p);
    var label = p.querySelector('.preview__label'), cur = 0;
    function show(i) {
      if (i === cur || !imgs[i]) return;
      cur = i;
      imgs.forEach(function (im, k) {
        im.classList.toggle('is-active', k === i);
        if (k === i) im.removeAttribute('aria-hidden'); else im.setAttribute('aria-hidden', 'true');
      });
      ticks.forEach(function (t, k) { t.classList.toggle('is-active', k === i); });
      var nextLabel = imgs[i].getAttribute('data-label') || '';
      if (label) label.textContent = nextLabel;
      if (p.hasAttribute('data-zoomable')) {
        p.href = imgs[i].getAttribute('src');
        p.setAttribute('aria-label', 'Enlarge preview: ' + nextLabel);
      }
    }
    p._show = show;
    if (p.hasAttribute('data-scrub') && imgs.length > 1) {
      p.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = p.getBoundingClientRect();
        show(Math.min(imgs.length - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * imgs.length))));
      });
      p.addEventListener('pointerleave', function () { show(0); });
    }
  });
  qa('[data-preview-block]').forEach(function (b) {
    var p = b.querySelector('[data-preview]'), btns = qa('.thumbs button', b);
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        p._show(parseInt(btn.getAttribute('data-i'), 10));
        btns.forEach(function (o) { if (o === btn) o.setAttribute('aria-current', 'true'); else o.removeAttribute('aria-current'); });
      });
    });
  });

  /* Zoomable project preview ---------------------------------------------- */
  var posterViewer = d.querySelector('[data-poster-viewer]');
  var posterTrigger = d.querySelector('[data-zoomable]');
  if (posterViewer && posterTrigger && typeof posterViewer.showModal === 'function') {
    var posterViewport = posterViewer.querySelector('[data-poster-viewport]');
    var posterImage = posterViewer.querySelector('[data-poster-image]');
    var posterTitle = posterViewer.querySelector('.poster-viewer__title');
    var zoomOut = posterViewer.querySelector('[data-zoom-out]');
    var zoomIn = posterViewer.querySelector('[data-zoom-in]');
    var zoomReset = posterViewer.querySelector('[data-zoom-reset]');
    var zoomLevel = posterViewer.querySelector('[data-zoom-level]');
    var closeViewer = posterViewer.querySelector('[data-viewer-close]');
    var zoom = 1;

    function renderPosterZoom() {
      if (!posterImage.complete || !posterImage.naturalWidth || !posterViewport.clientWidth || !posterViewport.clientHeight) return;
      var fit = Math.min(
        posterViewport.clientWidth / posterImage.naturalWidth,
        posterViewport.clientHeight / posterImage.naturalHeight,
        1
      );
      posterImage.style.maxWidth = 'none';
      posterImage.style.maxHeight = 'none';
      posterImage.style.width = (posterImage.naturalWidth * fit * zoom) + 'px';
      zoomLevel.textContent = Math.round(zoom * 100) + '%';
      zoomOut.disabled = zoom <= 1;
      zoomIn.disabled = zoom >= 4;
    }

    posterTrigger.addEventListener('click', function (event) {
      event.preventDefault();
      var selected = posterTrigger.querySelector('.preview__img.is-active');
      if (selected) {
        var src = selected.getAttribute('src');
        if (posterImage.getAttribute('src') !== src) posterImage.src = src;
        posterImage.alt = selected.alt;
        posterTitle.textContent = selected.getAttribute('data-label') || '';
      }
      zoom = 1;
      posterImage.style.width = '';
      posterImage.style.maxWidth = '100%';
      posterImage.style.maxHeight = '100%';
      posterViewer.showModal();
      renderPosterZoom();
    });
    zoomOut.addEventListener('click', function () { zoom = Math.max(1, zoom / 1.25); renderPosterZoom(); });
    zoomIn.addEventListener('click', function () { zoom = Math.min(4, zoom * 1.25); renderPosterZoom(); });
    zoomReset.addEventListener('click', function () { zoom = 1; renderPosterZoom(); });
    closeViewer.addEventListener('click', function () { posterViewer.close(); });
    posterImage.addEventListener('load', renderPosterZoom);
    posterViewer.addEventListener('click', function (event) {
      if (event.target === posterViewer) posterViewer.close();
    });
    window.addEventListener('resize', function () {
      if (posterViewer.open) renderPosterZoom();
    });
  }

  /* Work index: filter by tag (uses the URL hash, so filters can be linked) -- */
  var filter = d.querySelector('[data-filter]');
  if (filter) {
    var items = qa('.project'), links = qa('a', filter), count = d.querySelector('[data-count]');
    var known = links.map(function (a) { return a.getAttribute('data-tag'); });
    var apply = function () {
      var h = decodeURIComponent(location.hash.slice(1)) || 'all';
      if (known.indexOf(h) < 0) h = 'all';
      var n = 0;
      items.forEach(function (it) {
        var ok = h === 'all' || it.getAttribute('data-tags').split(',').indexOf(h) > -1;
        it.hidden = !ok;
        if (ok) { n++; it.classList.add('is-in'); }
      });
      links.forEach(function (a) {
        if (a.getAttribute('data-tag') === h) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      if (count) count.textContent = h === 'all' ? '' : 'Showing ' + n + ' of ' + items.length;
    };
    window.addEventListener('hashchange', apply);
    apply();
  }

  /* Project page: table of contents with scroll position -------------------- */
  var toc = d.querySelector('[data-toc]');
  if (toc) {
    var heads = qa('.project-prose h2[id]');
    var tlinks = heads.map(function (h) {
      var a = d.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      toc.appendChild(a); return a;
    });
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var i = heads.indexOf(en.target);
          tlinks.forEach(function (a, k) { a.classList.toggle('is-current', k === i); });
        });
      }, { rootMargin: '-15% 0px -75% 0px' });
      heads.forEach(function (h) { spy.observe(h); });
    }
  }

  /* PDF reader: load the embedded PDF only when asked ----------------------- */
  var openBtn = d.querySelector('[data-reader-open]'), reader = d.querySelector('.reader');
  if (openBtn && reader) {
    openBtn.addEventListener('click', function () {
      var open = reader.hidden;
      if (open && !reader.firstChild) {
        var f = d.createElement('iframe');
        f.src = reader.getAttribute('data-src') + '#view=FitH';
        f.title = 'PDF: ' + reader.getAttribute('data-title');
        reader.appendChild(f);
      }
      reader.hidden = !open;
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      openBtn.textContent = open ? 'Close reader' : 'Read in this page';
      if (open) reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();
