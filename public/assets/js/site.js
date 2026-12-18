// ECA design sample: menu sheet, tabs, scroll glow, progress line and reveals. No dependencies.
(function () {
  var btn = document.querySelector('.menu-btn');
  var sheet = document.getElementById('menu-sheet');
  if (btn && sheet) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      sheet.hidden = open;
      if (!open) { var first = sheet.querySelector('a'); if (first) first.focus(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sheet.hidden) {
        sheet.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus();
      }
    });
  }


  // Tabs: [data-tabs] wraps a .tabs__bar (buttons) and .tab-panel elements.
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') select((i + 1) % tabs.length, true);
        if (e.key === 'ArrowLeft') select((i - 1 + tabs.length) % tabs.length, true);
      });
    });
    select(0);
  });

  // Header dropdown: close on outside click or Escape.
  var drops = document.querySelectorAll('details.drop');
  document.addEventListener('click', function (e) {
    drops.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') drops.forEach(function (d) { if (d.open) { d.open = false; d.querySelector('summary').focus(); } });
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll effects, one rAF per frame:
  // - the gold glow drifts down and to the right, like the path in the logo;
  // - a thin gold line at the top shows how far down the page the visitor is.
  var glow = reduce ? null : document.querySelector('.env__glow');
  var bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0).toFixed(4) + ')';
    if (glow) {
      var t = Math.min(y, 1400) / 1400;
      glow.style.transform = 'translate3d(' + (t * 28).toFixed(2) + 'vw,' + (Math.min(y, 1400) * 0.6).toFixed(1) + 'px,0) scale(' + (1 + t * 0.15).toFixed(3) + ')';
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // "On this page": dropdown on small screens, scroll-spy highlight everywhere
  var toc = document.querySelector('[data-toc]');
  if (toc) {
    var tocBtn = toc.querySelector('.toc__toggle');
    var tocLinks = Array.prototype.slice.call(toc.querySelectorAll('.toc__list a'));
    toc.classList.add('toc--js');
    tocBtn.hidden = false;
    var setOpen = function (open, focusBtn) {
      toc.classList.toggle('is-open', open);
      tocBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && tocLinks[0]) tocLinks[0].focus();
      if (!open && focusBtn) tocBtn.focus();
    };
    tocBtn.addEventListener('click', function () { setOpen(!toc.classList.contains('is-open')); });
    tocLinks.forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('click', function (e) {
      if (toc.classList.contains('is-open') && !toc.contains(e.target)) setOpen(false);
    });
    toc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toc.classList.contains('is-open')) { e.preventDefault(); setOpen(false, true); }
    });
    var mark = function (id) {
      tocLinks.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    };
    var targets = tocLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    if ('IntersectionObserver' in window && targets.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { if (entry.isIntersecting) mark(entry.target.id); });
      }, { rootMargin: '-35% 0px -60% 0px' });
      targets.forEach(function (t) { spy.observe(t); });
    }
  }

  // The "A" over each section heading hops into place once, as the section scrolls in.
  // Only with motion on; otherwise the A simply stays put.
  var heads = document.querySelectorAll('.section__head');
  if (!reduce && 'IntersectionObserver' in window && heads.length) {
    document.documentElement.classList.add('a-hop');
    var hopIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); hopIO.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    heads.forEach(function (h) { hopIO.observe(h); });
  }

  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();
