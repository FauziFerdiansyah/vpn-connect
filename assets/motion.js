/* Kinetic UI layer:
   - AOS (Animate On Scroll) with distinct per-section animations
   - Header scroll progress beam + Capabilities & Changelog scroll-driven vertical rails
   - Exact platform-matching 60-second sliding traffic bar graph (smooth 60fps scroll,
     square-root scaling, orange gradient Download above, muted Upload below, live peak)
   - Pointer-reactive 3D glass tilt on the single hero showcase & spotlight on Download card
   - OS auto-detection & subtle magnetic pull on primary buttons */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(pointer: fine)');

  /* ---------- 1. Initialize AOS (Animate On Scroll) with silky blur-dissolve ---------- */
  if (window.AOS) {
    window.AOS.init({
      duration: 860,
      easing: 'ease-out-cubic',
      once: true,
      offset: 20,
      disable: function () { return reduced.matches; }
    });
    window.addEventListener('load', function () { window.AOS.refresh(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { window.AOS.refresh(); });
    }
  }

  /* ---------- 2. Header scroll beam + scroll-driven vertical section rails (zero reflow on scroll) ---------- */
  var nav = document.querySelector('.nav');
  var railFill = document.getElementById('nav-progress');
  var capRail = document.getElementById('cap-progress');
  var clRail = document.getElementById('cl-progress');
  var capSec = document.getElementById('features');
  var clSec = document.getElementById('changelog');
  var lastScrollY = -1, scrollTick = false, isScrolled = false;
  var docMax = 1, vh = 800, capTop = 0, capH = 1, clTop = 0, clH = 1;

  function cacheLayout() {
    vh = window.innerHeight || 800;
    docMax = Math.max(1, document.documentElement.scrollHeight - vh);
    if (capSec) { capTop = capSec.offsetTop; capH = Math.max(1, capSec.offsetHeight); }
    if (clSec) { clTop = clSec.offsetTop; clH = Math.max(1, clSec.offsetHeight); }
  }

  function syncScroll() {
    scrollTick = false;
    var y = window.scrollY || 0;
    if (y === lastScrollY) return;
    lastScrollY = y;

    var wantScrolled = y > 24;
    if (nav && wantScrolled !== isScrolled) {
      isScrolled = wantScrolled;
      nav.classList.toggle('scrolled', wantScrolled);
    }
    var p = Math.min(1, Math.max(0, y / docMax));
    if (railFill) railFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (capRail) {
      var cp = Math.min(1, Math.max(0, (y + vh * 0.65 - capTop) / Math.max(1, capH - vh * 0.2)));
      capRail.style.transform = 'scaleY(' + cp.toFixed(4) + ')';
    }
    if (clRail) {
      var lp = Math.min(1, Math.max(0, (y + vh * 0.65 - clTop) / Math.max(1, clH - vh * 0.2)));
      clRail.style.transform = 'scaleY(' + lp.toFixed(4) + ')';
    }
  }

  function onScroll() {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(syncScroll);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { cacheLayout(); onScroll(); }, { passive: true });
  window.addEventListener('load', function () { cacheLayout(); syncScroll(); });
  cacheLayout();
  syncScroll();

  /* ---------- 3. OS detection for smart primary CTA & download row ---------- */
  function detectOS() {
    var ua = (navigator.userAgent || '').toLowerCase();
    var plat = (navigator.platform || '').toLowerCase();
    if (/android/.test(ua)) return 'android';
    if (/win/.test(plat) || /windows/.test(ua)) return 'win';
    return 'mac';
  }
  var os = detectOS();
  var meta = {
    mac: { href: 'https://github.com/FauziFerdiansyah/vpn-connect-mac/releases/latest', key: 'cta-mac' },
    win: { href: 'https://github.com/FauziFerdiansyah/vpn-connect-win/releases/latest', key: 'cta-win' },
    android: { href: 'https://github.com/FauziFerdiansyah/vpn-connect-android/releases/latest', key: 'cta-android' }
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

  /* ---------- 4. Cursor spotlight on Download glass card ---------- */
  var dlCard = document.querySelector('.dl-glass');
  if (dlCard && finePointer.matches && !reduced.matches) {
    dlCard.addEventListener('pointermove', function (e) {
      var r = dlCard.getBoundingClientRect();
      dlCard.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
      dlCard.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    });
  }

  /* ---------- 5. 3D glass tilt + specular sweep on the single hero showcase ---------- */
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
          'radial-gradient(360px circle at ' + sx.toFixed(1) + '% ' + sy.toFixed(1) + '%, rgba(255,232,186,0.25), transparent 62%)';
      }
      if (Math.abs(trx - rx) > 0.02 || Math.abs(try_ - ry) > 0.02) {
        tiltRaf = requestAnimationFrame(tickTilt);
      }
    }

    stage.addEventListener('pointermove', function (e) {
      var b = stage.getBoundingClientRect();
      var nx = (e.clientX - b.left) / Math.max(1, b.width);
      var ny = (e.clientY - b.top) / Math.max(1, b.height);
      try_ = (nx - 0.5) * 12;
      trx = (0.5 - ny) * 10;
      tsx = nx * 100;
      tsy = ny * 100;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(tickTilt);
    });
    stage.addEventListener('pointerleave', function () {
      trx = 0; try_ = 0; tsx = 50; tsy = 25;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(tickTilt);
    });
  }

  /* ---------- 6. Subtle magnetic pull on primary buttons ---------- */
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

  /* ---------- 7. Exact platform-matching 60s continuous traffic bar graph ---------- */
  var graph = document.getElementById('mini-traffic');
  if (graph) {
    var gctx = graph.getContext('2d');
    var SAMPLE_COUNT = 64;
    var STEP_MS = 1000; // 1 bar per second, scrolling smoothly pixel-by-pixel at 60fps
    var down = new Float32Array(SAMPLE_COUNT);
    var up = new Float32Array(SAMPLE_COUNT);

    // Seed with realistic traffic profile + a signature tall peak like mac-connected.png
    for (var i = 0; i < SAMPLE_COUNT; i++) {
      var wave = 0.08 + Math.max(0, Math.sin(i * 0.24) * 0.14 + Math.cos(i * 0.13) * 0.09);
      down[i] = wave + Math.random() * 0.12;
      up[i] = 0.015 + wave * 0.18 + Math.random() * 0.03;
    }
    down[34] = 0.96;
    up[34] = 0.28;

    var lastTick = performance.now();
    var gVisible = false, gRaf = 0;
    var downValEl = document.getElementById('mt-down');
    var upValEl = document.getElementById('mt-up');
    var peakValEl = document.getElementById('mt-peak');

    function formatRate(kb) {
      if (kb >= 1000) return { v: (kb / 1024).toFixed(1), u: 'MB/s' };
      return { v: kb >= 100 ? Math.round(kb) : kb.toFixed(1), u: 'KB/s' };
    }

    function pushSample() {
      for (var k = 0; k < SAMPLE_COUNT - 1; k++) {
        down[k] = down[k + 1];
        up[k] = up[k + 1];
      }
      var spike = Math.random() > 0.92 ? (0.55 + Math.random() * 0.40) : 0;
      var prev = down[SAMPLE_COUNT - 2];
      var nextDown = Math.min(0.98, Math.max(0.03, prev * 0.55 + (0.08 + Math.random() * 0.24) * 0.45 + spike));
      var nextUp = Math.min(0.45, Math.max(0.01, nextDown * (0.14 + Math.random() * 0.14)));
      down[SAMPLE_COUNT - 1] = nextDown;
      up[SAMPLE_COUNT - 1] = nextUp;

      var dKb = nextDown * 1200;
      var uKb = nextUp * 420;
      var maxPeak = 0;
      for (var m = 0; m < SAMPLE_COUNT; m++) {
        if (down[m] > maxPeak) maxPeak = down[m];
      }
      var df = formatRate(dKb), uf = formatRate(uKb), pf = formatRate(maxPeak * 5200);
      if (downValEl) downValEl.innerHTML = '<b>' + df.v + '</b><small>' + df.u + '</small>';
      if (upValEl) upValEl.innerHTML = '<b>' + uf.v + '</b><small>' + uf.u + '</small>';
      if (peakValEl) peakValEl.textContent = pf.v + ' ' + pf.u;
    }

    function drawTraffic(now) {
      gRaf = 0;
      if (!gVisible || document.hidden || !gctx) return;

      // Never catch up after tab sleep/backgrounding: clamp idle gap cleanly
      var elapsed = now - lastTick;
      if (!reduced.matches) {
        if (elapsed > STEP_MS * 1.5 || elapsed < 0) {
          lastTick = now;
          elapsed = 0;
        } else if (elapsed >= STEP_MS) {
          pushSample();
          lastTick += STEP_MS;
          elapsed = Math.max(0, now - lastTick);
        }
      }
      var frac = reduced.matches ? 0 : Math.min(1, elapsed / STEP_MS);

      var rect = graph.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(160, Math.round(rect.width));
      var h = Math.max(64, Math.round(rect.height));
      if (graph.width !== Math.round(w * dpr) || graph.height !== Math.round(h * dpr)) {
        graph.width = Math.round(w * dpr);
        graph.height = Math.round(h * dpr);
      }

      var light = document.documentElement.getAttribute('data-theme') === 'light';
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.clearRect(0, 0, w, h);

      var visibleBars = 60;
      var slot = w / visibleBars;
      var bw = Math.max(2.2, slot * 0.56);
      var mid = Math.round(h * 0.68);
      var maxUpH = mid - 5;
      var maxDnH = h - mid - 5;

      // Subtle center baseline matching the real app
      gctx.fillStyle = light ? 'rgba(110, 60, 18, 0.16)' : 'rgba(255, 232, 195, 0.16)';
      gctx.fillRect(0, mid, w, 1);

      // Warm orange vertical gradient for download bars (identical to Mac/Win/Android)
      var dlGrad = gctx.createLinearGradient(0, 4, 0, mid);
      if (light) {
        dlGrad.addColorStop(0, '#f59e0b');
        dlGrad.addColorStop(1, '#d97706');
      } else {
        dlGrad.addColorStop(0, '#fbbf24');
        dlGrad.addColorStop(0.55, '#f97316');
        dlGrad.addColorStop(1, '#ea580c');
      }
      var ulFill = light ? 'rgba(120, 74, 38, 0.42)' : 'rgba(235, 220, 200, 0.42)';

      // Draw bars sliding continuously to the left by frac * slot
      for (var j = 0; j < SAMPLE_COUNT; j++) {
        var idx = j - (SAMPLE_COUNT - visibleBars - 1);
        var x = (idx - frac) * slot + (slot - bw) * 0.5;
        if (x + bw < -2 || x > w + 2) continue;

        // Square-root scale identical to ChartMath.kt / TrafficChart
        var dh = Math.max(2, Math.sqrt(down[j]) * maxUpH);
        var uh = Math.max(1.5, Math.sqrt(up[j]) * maxDnH);
        var rad = Math.min(bw * 0.5, 2.5);

        gctx.fillStyle = dlGrad;
        gctx.beginPath();
        gctx.roundRect ? gctx.roundRect(x, mid - dh - 1, bw, dh, [rad, rad, 0, 0]) : gctx.rect(x, mid - dh - 1, bw, dh);
        gctx.fill();

        gctx.fillStyle = ulFill;
        gctx.beginPath();
        gctx.roundRect ? gctx.roundRect(x, mid + 2, bw, uh, [0, 0, rad, rad]) : gctx.rect(x, mid + 2, bw, uh);
        gctx.fill();
      }

      if (!reduced.matches) gRaf = requestAnimationFrame(drawTraffic);
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && gVisible && !gRaf) {
        lastTick = performance.now();
        gRaf = requestAnimationFrame(drawTraffic);
      }
    });

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        gVisible = !!(entries[0] && entries[0].isIntersecting);
        if (gVisible && !gRaf) {
          lastTick = performance.now();
          gRaf = requestAnimationFrame(drawTraffic);
        }
      }, { threshold: 0.05 }).observe(graph);
    } else {
      gVisible = true;
      drawTraffic(performance.now());
    }
  }
})();
