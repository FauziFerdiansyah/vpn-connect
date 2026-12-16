/* Halftone wordmark band: "VPN Connect" rendered as an interactive field of dots.
   Each dot radius matches letter coverage; pointer repulsion pushes dots on smooth
   springs and warms them toward amber; clicking sends a shock ring through the word.
   Zero lag: sleeps automatically once settled and pauses when scrolled off-screen. */
(function () {
  'use strict';

  function hex(h) {
    var m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((h || '').trim());
    if (!m) return null;
    var s = m[1].length === 3 ? m[1].split('').map(function (c) { return c + c; }).join('') : m[1];
    return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
  }
  function radius(coverage, gap) {
    var c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
    return Math.sqrt(c) * gap * 0.56;
  }
  function step(x, y, vx, vy, hx, hy, px, py, r) {
    var dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
    if (r > 0 && d2 < r * r) {
      var d = Math.sqrt(d2) + 0.001, f = (1 - d / r) * 2.8;
      vx += (dx / d) * f;
      vy += (dy / d) * f;
    }
    vx = (vx + (hx - x) * 0.055) * 0.84;
    vy = (vy + (hy - y) * 0.055) * 0.84;
    return [x + vx, y + vy, vx, vy];
  }
  function warmth(x, y, hx, hy, span) {
    var d = Math.hypot(x - hx, y - hy);
    return span > 0 ? Math.min(1, d / span) : 0;
  }
  function fitSize(measured, width) {
    return measured > 0 ? (width / measured) * 100 : 0;
  }

  function start(root) {
    var canvas = root.querySelector('canvas');
    var ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;

    var word = root.getAttribute('data-wordmark') || 'VPN Connect';
    var fontFamily = root.getAttribute('data-font') || '"Darker Grotesque", "Geist", sans-serif';
    var weight = Number(root.getAttribute('data-weight')) || 900;
    var darkInk = root.getAttribute('data-ink') || '#f7efe2';
    var lightInk = root.getAttribute('data-ink-light') || '#23150a';
    var warmColor = root.getAttribute('data-warm') || '#f59e0b';
    var baseGap = Number(root.getAttribute('data-gap')) || 6;
    var num = function (name, fb) {
      var v = root.getAttribute(name);
      return v !== null && v !== '' && isFinite(Number(v)) ? Number(v) : fb;
    };
    var crop = Math.max(0, Math.min(0.6, num('data-crop', 0.14)));
    var pushRadius = Number(root.getAttribute('data-radius')) || 105;

    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var inkColor = document.documentElement.getAttribute('data-theme') === 'light' ? lightInk : darkInk;
    var ink = hex(inkColor) || [247, 239, 226];
    var warm = hex(warmColor) || [245, 158, 11];
    function syncInk() {
      inkColor = document.documentElement.getAttribute('data-theme') === 'light' ? lightInk : darkInk;
      ink = hex(inkColor) || [247, 239, 226];
      wake();
    }
    window.addEventListener('vc-theme', syncInk);
    var w = 0, h = 0, dpr = 1, px = -1e5, py = -1e5, raf = 0, visible = false, awake = true;
    var ring = { x: 0, y: 0, t: -1 };
    var dots = new Float32Array(0), count = 0;

    function layout() {
      var rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      var mask = document.createElement('canvas');
      mask.width = w;
      mask.height = h;
      var m = mask.getContext('2d', { willReadFrequently: true });
      if (!m) return;

      m.font = weight + ' 100px ' + fontFamily;
      var fit = fitSize(m.measureText(word).width, w * 0.97);
      m.font = weight + ' ' + fit + 'px ' + fontFamily;
      var box = m.measureText(word);
      var cap = box.actualBoundingBoxAscent || fit * 0.72;
      m.fillStyle = '#000';
      m.textBaseline = 'alphabetic';
      m.fillText(word, (w - box.width) / 2, h + cap * crop);
      var img = m.getImageData(0, 0, w, h).data;

      // Adapt dot gap slightly on narrow phones so letterforms stay super legible
      var gap = w < 520 ? Math.max(4, baseGap - 1) : Math.max(4, baseGap);
      var cols = Math.ceil(w / gap), rows = Math.ceil(h / gap), tmp = [];
      for (var gy = 0; gy < rows; gy++) {
        for (var gx = 0; gx < cols; gx++) {
          var sum = 0;
          for (var sy = 0; sy < 3; sy++) {
            for (var sx = 0; sx < 3; sx++) {
              var x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
              var y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
              sum += img[(y * w + x) * 4 + 3];
            }
          }
          var cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          var hx = gx * gap + gap / 2, hy = gy * gap + gap / 2;
          tmp.push(hx, hy, 0, 0, hx, hy, radius(cov, gap));
        }
      }
      dots = new Float32Array(tmp);
      count = tmp.length / 7;
      awake = true;
    }

    function draw(now) {
      var reduced = motionQuery.matches;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var r = reduced ? 0 : Math.max(0, pushRadius);
      var ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      var ringR = ringAge * 0.95;
      var moving = false;

      ctx.fillStyle = inkColor;
      ctx.beginPath();
      var warmDots = [];

      for (var i = 0; i < count; i++) {
        var j = i * 7;
        var x = dots[j], y = dots[j + 1], vx = dots[j + 2], vy = dots[j + 3], hx = dots[j + 4], hy = dots[j + 5];
        if (!reduced) {
          if (ringAge < 950) {
            var rx = hx - ring.x, ry = hy - ring.y, d = Math.sqrt(rx * rx + ry * ry) + 0.001;
            var band = 1 - Math.min(1, Math.abs(d - ringR) / 28);
            if (band > 0) {
              var f = band * 3.4 * (1 - ringAge / 950);
              vx += (rx / d) * f;
              vy += (ry / d) * f;
            }
          }
          var s = step(x, y, vx, vy, hx, hy, px, py, r);
          x = s[0]; y = s[1]; vx = s[2]; vy = s[3];
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) {
            moving = true;
          } else {
            x = hx; y = hy; vx = 0; vy = 0;
          }
          dots[j] = x; dots[j + 1] = y; dots[j + 2] = vx; dots[j + 3] = vy;
        }
        var k = warmth(x, y, hx, hy, 26), rad = dots[j + 6];
        if (k > 0.02) {
          warmDots.push(x, y, rad, k);
        } else {
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, 6.2832);
        }
      }
      ctx.fill();

      for (var n = 0; n < warmDots.length; n += 4) {
        var q = warmDots[n + 3];
        ctx.fillStyle = 'rgb(' +
          Math.round(ink[0] + (warm[0] - ink[0]) * q) + ',' +
          Math.round(ink[1] + (warm[1] - ink[1]) * q) + ',' +
          Math.round(ink[2] + (warm[2] - ink[2]) * q) + ')';
        ctx.beginPath();
        ctx.arc(warmDots[n], warmDots[n + 1], warmDots[n + 2], 0, 6.2832);
        ctx.fill();
      }

      awake = moving || ringAge < 950 || px > -1e4;
    }

    function loop(now) {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (awake) raf = requestAnimationFrame(loop);
    }
    function wake() {
      awake = true;
      if (!raf && visible) raf = requestAnimationFrame(loop);
    }
    function local(e) {
      var b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    }

    root.addEventListener('pointermove', function (e) {
      var p = local(e);
      px = p[0]; py = p[1];
      wake();
    });
    root.addEventListener('pointerleave', function () {
      px = -1e5; py = -1e5;
      wake();
    });
    root.addEventListener('pointerdown', function (e) {
      if (motionQuery.matches || (e.target.closest && e.target.closest('a,button'))) return;
      var p = local(e);
      ring = { x: p[0], y: p[1], t: performance.now() };
      wake();
    });

    if (window.ResizeObserver) {
      new ResizeObserver(function () { layout(); draw(performance.now()); wake(); }).observe(root);
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        visible = !!(entries[0] && entries[0].isIntersecting);
        if (visible) wake();
      }).observe(root);
    } else {
      visible = true;
    }

    var face = weight + ' 100px ' + fontFamily;
    var ready = document.fonts && document.fonts.load ? document.fonts.load(face, word).catch(function () {}) : Promise.resolve();
    ready.then(function () { layout(); draw(performance.now()); wake(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { layout(); draw(performance.now()); wake(); });
    }
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', function () { wake(); });
    }
  }

  function init() {
    var roots = document.querySelectorAll('[data-wordmark-band]');
    for (var i = 0; i < roots.length; i++) start(roots[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
