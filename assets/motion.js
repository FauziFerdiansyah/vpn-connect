/* Kinetic UI layer:
   - Header scroll state + animated turbo-snail gliding along the progress track
     (while the primary header logo stays solidly anchored)
   - Pointer-reactive 3D glass tilt + specular sheen on the single hero showcase
   - OS auto-detection for the primary download CTA and release ledger highlight
   - Live 60fps mini traffic bar chart inside Capabilities (mirroring the apps)
   - Subtle magnetic pull on primary buttons and scroll-triggered reveals
   Honors prefers-reduced-motion throughout. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(pointer: fine)');

  /* ---------- 1. Header scroll progress + moving turbo-snail runner ---------- */
  var nav = document.querySelector('.nav');
  var railFill = document.getElementById('nav-progress');
  var runner = document.getElementById('nav-snail');
  var lastScrollY = -1, scrollTick = false;

  function syncHeader() {
    scrollTick = false;
    var y = window.scrollY || 0;
    if (y === lastScrollY) return;
    lastScrollY = y;

    if (nav) nav.classList.toggle('scrolled', y > 24);

    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.min(1, Math.max(0, y / max));
    if (railFill) railFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (runner) {
      // keep runner inside track padding (2% .. 96%)
      var pct = 2 + p * 94;
      runner.style.left = pct.toFixed(2) + '%';
    }
  }

  function onScroll() {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(syncHeader);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  syncHeader();

  /* ---------- 2. OS detection for smart primary CTA & download row ---------- */
  function detectOS() {
    var ua = (navigator.userAgent || '').toLowerCase();
    var plat = (navigator.platform || '').toLowerCase();
    if (/android/.test(ua)) return 'android';
    if (/win/.test(plat) || /windows/.test(ua)) return 'win';
    return 'mac';
  }
  var os = detectOS();
  var meta = {
    mac: {
      href: 'https://github.com/FauziFerdiansyah/vpn-connect-mac/releases/latest',
      key: 'cta-mac'
    },
    win: {
      href: 'https://github.com/FauziFerdiansyah/vpn-connect-win/releases/latest',
      key: 'cta-win'
    },
    android: {
      href: 'https://github.com/FauziFerdiansyah/vpn-connect-android/releases/latest',
      key: 'cta-android'
    }
  };

  var primaryCta = document.getElementById('primary-dl');
  if (primaryCta && meta[os]) {
    primaryCta.href = meta[os].href;
    var label = primaryCta.querySelector('[data-primary-label]');
    if (label) label.setAttribute('data-i18n', meta[os].key);
    primaryCta.setAttribute('data-os', os);
  }
  document.querySelectorAll('.dl-row[data-os]').forEach(function (row) {
    row.classList.toggle('is-current', row.getAttribute('data-os') === os);
  });

  /* ---------- 3. 3D glass tilt + specular sweep on the single showcase ---------- */
  var stage = document.getElementById('hero-stage');
  var frame = stage && stage.querySelector('.device-frame');
  var sheen = stage && stage.querySelector('.device-sheen');
  if (stage && frame && finePointer.matches && !reduced.matches) {
    var rx = 0, ry = 0, trx = 0, try_ = 0, sx = 50, sy = 30, tsx = 50, tsy = 30, tiltRaf = 0;

    function tickTilt() {
      tiltRaf = 0;
      rx += (trx - rx) * 0.1;
      ry += (try_ - ry) * 0.1;
      sx += (tsx - sx) * 0.12;
      sy += (tsy - sy) * 0.12;
      frame.style.transform =
        'perspective(1100px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateZ(0)';
      if (sheen) {
        sheen.style.background =
          'radial-gradient(360px circle at ' + sx.toFixed(1) + '% ' + sy.toFixed(1) + '%, rgba(255,232,186,0.22), transparent 62%)';
      }
      if (Math.abs(trx - rx) > 0.02 || Math.abs(try_ - ry) > 0.02) {
        tiltRaf = requestAnimationFrame(tickTilt);
      }
    }

    stage.addEventListener('pointermove', function (e) {
      var b = stage.getBoundingClientRect();
      var nx = (e.clientX - b.left) / Math.max(1, b.width);
      var ny = (e.clientY - b.top) / Math.max(1, b.height);
      try_ = (nx - 0.5) * 11;
      trx = (0.5 - ny) * 9;
      tsx = nx * 100;
      tsy = ny * 100;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(tickTilt);
    });
    stage.addEventListener('pointerleave', function () {
      trx = 0; try_ = 0; tsx = 50; tsy = 25;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(tickTilt);
    });
  }

  /* ---------- 4. Subtle magnetic pull on primary buttons ---------- */
  if (finePointer.matches && !reduced.matches) {
    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        var dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
        el.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- 5. Live mini traffic bar graph (mirrors the apps) ---------- */
  var graph = document.getElementById('mini-traffic');
  if (graph) {
    var gctx = graph.getContext('2d');
    var bars = 46;
    var down = new Float32Array(bars);
    var up = new Float32Array(bars);
    for (var i = 0; i < bars; i++) {
      down[i] = 0.16 + Math.sin(i * 0.36) * 0.14 + Math.random() * 0.32;
      up[i] = 0.08 + Math.cos(i * 0.28) * 0.06 + Math.random() * 0.14;
    }
    var gVisible = false, gRaf = 0, lastStep = 0;
    var downReadout = document.getElementById('mt-down');
    var upReadout = document.getElementById('mt-up');

    function drawTraffic(now) {
      gRaf = 0;
      if (!gVisible || !gctx) return;

      if (!reduced.matches && now - lastStep > 420) {
        lastStep = now;
        for (var k = 0; k < bars - 1; k++) { down[k] = down[k + 1]; up[k] = up[k + 1]; }
        var burst = Math.random() > 0.84 ? 0.45 : 0;
        down[bars - 1] = Math.min(0.95, 0.15 + Math.random() * 0.45 + burst);
        up[bars - 1] = Math.min(0.7, 0.07 + Math.random() * 0.2 + burst * 0.3);
        if (downReadout) downReadout.textContent = Math.round(down[bars - 1] * 380) + ' KB/s';
        if (upReadout) upReadout.textContent = Math.round(up[bars - 1] * 95) + ' KB/s';
      }

      var rect = graph.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(120, Math.round(rect.width));
      var h = Math.max(48, Math.round(rect.height));
      if (graph.width !== Math.round(w * dpr) || graph.height !== Math.round(h * dpr)) {
        graph.width = Math.round(w * dpr);
        graph.height = Math.round(h * dpr);
      }

      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.clearRect(0, 0, w, h);

      var mid = Math.round(h * 0.64);
      gctx.fillStyle = 'rgba(255, 232, 195, 0.12)';
      gctx.fillRect(0, mid, w, 1);

      var slot = w / bars;
      var bw = Math.max(2, slot * 0.56);
      for (var j = 0; j < bars; j++) {
        var edgeFade = Math.min(1, j / 6, (bars - 1 - j) / 4);
        var x = j * slot + (slot - bw) * 0.5;
        var dh = Math.max(2, Math.sqrt(down[j]) * (mid - 6));
        var uh = Math.max(1.5, Math.sqrt(up[j]) * (h - mid - 6));

        gctx.fillStyle = 'rgba(245, 158, 11, ' + (0.28 + 0.68 * edgeFade).toFixed(2) + ')';
        gctx.beginPath();
        gctx.roundRect ? gctx.roundRect(x, mid - dh - 1, bw, dh, 2) : gctx.rect(x, mid - dh - 1, bw, dh);
        gctx.fill();

        gctx.fillStyle = 'rgba(245, 232, 213, ' + (0.14 + 0.34 * edgeFade).toFixed(2) + ')';
        gctx.beginPath();
        gctx.roundRect ? gctx.roundRect(x, mid + 2, bw, uh, 2) : gctx.rect(x, mid + 2, bw, uh);
        gctx.fill();
      }

      if (!reduced.matches) gRaf = requestAnimationFrame(drawTraffic);
    }

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        gVisible = !!(entries[0] && entries[0].isIntersecting);
        if (gVisible && !gRaf) gRaf = requestAnimationFrame(drawTraffic);
      }, { threshold: 0.05 }).observe(graph);
    } else {
      gVisible = true;
      drawTraffic(performance.now());
    }
  }

  /* ---------- 6. Scroll reveal choreography ---------- */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && window.IntersectionObserver && !reduced.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
