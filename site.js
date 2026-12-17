(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // Mobile menu
  var menuBtn = document.querySelector('.menu-button');
  var mobileNav = document.getElementById('mobile-navigation');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mobileNav.classList.toggle('is-open', open);
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // Reveal on scroll
  var reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });

    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || reduce) return;
        var shell = e.target.querySelector('.scene-shell');
        if (shell && !shell.dataset.settled && shell.animate) {
          shell.dataset.settled = 'true';
          shell.animate([
            { transform: 'translate3d(0, 7vh, 0) perspective(1200px) rotateX(2.5deg) scaleY(.975)', filter: 'blur(2px)' },
            { transform: 'translate3d(0, -14px, 0) perspective(1200px) rotateX(-.4deg) scaleY(1.006)', filter: 'blur(0)', offset: 0.72 },
            { transform: 'translate3d(0, 0, 0) perspective(1200px) rotateX(0) scaleY(1)', filter: 'blur(0)' }
          ], { duration: 1050, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'none' });
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('[data-scene]').forEach(function (el) { so.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Scroll progress, drift and parallax
  var parallax = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var frame = 0, drift = 0, vel = 0, target = 0, lastY = window.scrollY;
  function tick() {
    var y = window.scrollY;
    var max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
    root.style.setProperty('--scroll-progress', String(Math.min(y / max, 1)));
    if (!reduce) {
      target = Math.max(-18, Math.min(18, (y - lastY) * 0.7));
      vel += (target - drift) * 0.12;
      vel *= 0.68;
      drift += vel;
      root.style.setProperty('--scroll-drift', drift.toFixed(2) + 'px');
      parallax.forEach(function (el) {
        var s = Number(el.dataset.parallax || 0.05);
        var x = Number(el.dataset.parallaxX || 0);
        var r = Number(el.dataset.parallaxRotate || 0);
        var rect = el.getBoundingClientRect();
        var off = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.setProperty('--parallax-y', (off * s).toFixed(2) + 'px');
        el.style.setProperty('--parallax-x', (off * x).toFixed(2) + 'px');
        el.style.setProperty('--parallax-rotate', Math.max(-5, Math.min(5, off * r)).toFixed(2) + 'deg');
      });
    }
    lastY = y;
    target *= 0.72;
    if (!reduce && (Math.abs(vel) > 0.02 || Math.abs(target - drift) > 0.02)) {
      frame = window.requestAnimationFrame(tick);
    } else {
      drift = 0;
      root.style.setProperty('--scroll-drift', '0px');
      frame = 0;
    }
  }
  function schedule() { if (!frame) frame = window.requestAnimationFrame(tick); }
  tick();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  document.body.classList.add('site-ready');
})();
