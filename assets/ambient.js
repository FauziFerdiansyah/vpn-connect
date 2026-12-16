/* Interactive 3D Encrypted VPN Globe (Native Retina Canvas, zero external deps).
   Renders Earth's real continents as razor-sharp 3D Fibonacci-sphere dots with
   a glowing atmospheric Fresnel rim, live animated 3D great-circle VPN tunnel
   arcs carrying luminous data comets between global hubs (Jakarta, Singapore,
   Tokyo, Frankfurt, London, New York, San Francisco, Sydney, Sao Paulo), and
   expanding city radar ping rings. Runs at native 2x Retina DPR in <1ms/frame
   for zero blur/aliasing and locked 60-120fps scroll performance in Dark & Light. */
(function () {
  'use strict';

  var canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  /* ---------- Compact accurate world continent polygons (lon, lat in degrees) ---------- */
  var LAND = [
    // North America
    [[-168,66],[-162,70],[-140,70],[-125,70],[-110,68],[-95,69],[-80,63],[-64,60],[-55,52],[-60,45],[-70,42],[-75,35],[-81,25],[-83,30],[-90,29],[-97,26],[-97,19],[-88,21],[-84,10],[-78,8],[-84,10],[-92,15],[-105,20],[-112,28],[-117,32],[-124,40],[-125,49],[-135,57],[-152,60],[-165,61]],
    // Greenland
    [[-52,60],[-42,60],[-22,70],[-18,81],[-45,83],[-65,77],[-56,68]],
    // South America
    [[-78,9],[-71,12],[-61,10],[-50,2],[-35,-6],[-38,-15],[-42,-23],[-52,-33],[-65,-42],[-68,-55],[-74,-52],[-72,-36],[-70,-18],[-81,-5],[-79,2]],
    // Europe
    [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[5,61],[14,68],[28,71],[42,67],[55,68],[60,56],[48,47],[40,44],[29,41],[24,37],[16,40],[12,44],[5,43],[-5,36]],
    // UK & Ireland
    [[-6,50],[2,51],[1,54],[-3,59],[-6,57]],
    // Africa
    [[-17,15],[-13,28],[-6,36],[10,37],[15,32],[25,32],[33,31],[40,18],[51,12],[44,2],[40,-10],[35,-24],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[-5,5],[-15,11]],
    // Madagascar
    [[44,-25],[47,-25],[50,-15],[48,-13],[44,-18]],
    // Asia mainland
    [[35,36],[45,38],[54,40],[60,56],[68,70],[105,76],[140,73],[170,66],[162,56],[142,54],[135,44],[129,35],[122,31],[118,24],[109,20],[106,10],[101,13],[98,17],[92,22],[88,22],[80,10],[77,8],[72,20],[66,25],[56,26],[49,30],[58,22],[52,15],[43,13],[36,28]],
    // Malay Peninsula
    [[99,13],[103,12],[104,2],[102,2],[99,8]],
    // Sumatra
    [[95,5],[99,3],[105,-5],[104,-6],[100,-2],[96,2]],
    // Java & Bali
    [[105,-6],[115,-8],[115,-9],[106,-7]],
    // Borneo
    [[109,1],[115,6],[119,5],[117,-3],[111,-3]],
    // Sulawesi
    [[119,1],[125,1],[122,-5],[119,-5]],
    // Papua
    [[132,-2],[141,-3],[148,-9],[141,-9],[135,-5]],
    // Philippines
    [[120,18],[123,14],[126,7],[122,7],[120,14]],
    // Japan
    [[130,32],[136,34],[141,38],[145,44],[140,42],[135,36]],
    // Australia
    [[114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[146,-18],[153,-27],[150,-37],[140,-38],[131,-32],[122,-34],[115,-34],[113,-26]],
    // New Zealand
    [[167,-46],[174,-41],[178,-37],[173,-35],[170,-43]]
  ];

  function pointInPoly(lon, lat, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1];
      var xj = poly[j][0], yj = poly[j][1];
      if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  function isLand(lon, lat) {
    for (var i = 0; i < LAND.length; i++) {
      if (pointInPoly(lon, lat, LAND[i])) return true;
    }
    return false;
  }

  function latLonToVec(latDeg, lonDeg) {
    var lat = latDeg * Math.PI / 180;
    var lon = lonDeg * Math.PI / 180;
    var cl = Math.cos(lat);
    return [cl * Math.sin(lon), Math.sin(lat), cl * Math.cos(lon)];
  }

  /* ---------- Build crisp high-density 3D Fibonacci-sphere land dots ---------- */
  var landPts = [];
  var N = 4800;
  var golden = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2;
    var r = Math.sqrt(Math.max(0, 1 - y * y));
    var theta = golden * i;
    var x = Math.cos(theta) * r;
    var z = Math.sin(theta) * r;
    var lat = Math.asin(y) * 180 / Math.PI;
    var lon = Math.atan2(x, z) * 180 / Math.PI;
    if (isLand(lon, lat)) {
      landPts.push([x, y, z, (i % 7) * 0.14]);
    }
  }

  /* ---------- Real VPN Server Hub Cities & Encrypted Tunnel Routes ---------- */
  var HUBS = [
    { name: 'JKT', lat: -6.2,  lon: 106.8, hero: true }, // Jakarta
    { name: 'SIN', lat:  1.35, lon: 103.8, hero: true }, // Singapore
    { name: 'TYO', lat: 35.68, lon: 139.7 },             // Tokyo
    { name: 'SYD', lat:-33.86, lon: 151.2 },             // Sydney
    { name: 'BOM', lat: 19.07, lon:  72.8 },             // Mumbai
    { name: 'FRA', lat: 50.11, lon:   8.6 },             // Frankfurt
    { name: 'LON', lat: 51.50, lon:  -0.1 },             // London
    { name: 'NYC', lat: 40.71, lon: -74.0 },             // New York
    { name: 'SFO', lat: 37.77, lon:-122.4 },             // San Francisco
    { name: 'GRU', lat:-23.55, lon: -46.6 },             // Sao Paulo
    { name: 'HKG', lat: 22.31, lon: 114.1 }              // Hong Kong
  ].map(function (h) {
    h.v = latLonToVec(h.lat, h.lon);
    return h;
  });

  var ROUTES = [
    [0, 1], [1, 2], [0, 3], [1, 4], [4, 5], [5, 6],
    [6, 7], [7, 8], [8, 2], [2, 10], [10, 0], [7, 9], [1, 5], [0, 2]
  ];

  // Precompute 3D raised great-circle arc sample points for each tunnel route
  var ARCS = ROUTES.map(function (pair, idx) {
    var a = HUBS[pair[0]].v, b = HUBS[pair[1]].v;
    var dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    var omega = Math.acos(dot);
    var sinO = Math.sin(omega) || 1;
    var lift = 0.14 + (omega / Math.PI) * 0.28;
    var steps = 36;
    var pts = [];
    for (var s = 0; s <= steps; s++) {
      var u = s / steps;
      var wa = Math.sin((1 - u) * omega) / sinO;
      var wb = Math.sin(u * omega) / sinO;
      var px = a[0] * wa + b[0] * wb;
      var py = a[1] * wa + b[1] * wb;
      var pz = a[2] * wa + b[2] * wb;
      var alt = 1 + Math.sin(u * Math.PI) * lift;
      pts.push([px * alt, py * alt, pz * alt]);
    }
    return {
      pts: pts,
      to: HUBS[pair[1]],
      phase: (idx / ROUTES.length),
      speed: 0.19 + (idx % 4) * 0.045,
      coral: idx % 3 === 0
    };
  });

  /* ---------- Subtle floating background stars / ambient dust (26 tiny crisp specks) ---------- */
  var DUST = [];
  for (var d = 0; d < 32; d++) {
    DUST.push({
      x: ((d * 73) % 1000) / 1000,
      y: ((d * 137) % 1000) / 1000,
      r: 0.8 + (d % 3) * 0.5,
      sp: 0.004 + (d % 5) * 0.002,
      ph: d * 0.9
    });
  }

  /* ---------- Runtime state ---------- */
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var w = 0, h = 0, dpr = 1;
  var mx = 0.55, my = 0.45, tx = 0.55, ty = 0.45;
  var scrollP = 0, targetScroll = 0;
  var isLight = document.documentElement.getAttribute('data-theme') === 'light';
  var raf = 0, simTime = 0, lastFrame = 0, paused = false;

  function resize() {
    w = Math.max(320, window.innerWidth);
    h = Math.max(320, window.innerHeight);
    // FULL native Retina crispness (capped at 2x) -> zero blur, zero burik!
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  function updateScroll() {
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
  }

  function rotPoint(v, cosY, sinY, cosX, sinX) {
    // Rotate around Y (longitude), then tilt around X (latitude)
    var x1 = v[0] * cosY + v[2] * sinY;
    var z1 = -v[0] * sinY + v[2] * cosY;
    var y2 = v[1] * cosX - z1 * sinX;
    var z2 = v[1] * sinX + z1 * cosX;
    return [x1, y2, z2];
  }

  function draw(now) {
    raf = 0;
    if (paused) return;

    if (!lastFrame) lastFrame = now;
    var dt = Math.min(0.05, Math.max(0, (now - lastFrame) * 0.001));
    lastFrame = now;
    if (!motion.matches) simTime += dt;

    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    scrollP += (targetScroll - scrollP) * 0.07;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Clean studio radial gradient backdrop
    var bgGrad = ctx.createRadialGradient(w * 0.66, h * 0.44, 0, w * 0.55, h * 0.5, Math.max(w, h) * 0.85);
    if (isLight) {
      bgGrad.addColorStop(0, '#fff4df');
      bgGrad.addColorStop(0.45, '#fcf2e3');
      bgGrad.addColorStop(1, '#f7ead6');
    } else {
      bgGrad.addColorStop(0, '#1e1006');
      bgGrad.addColorStop(0.42, '#0f0804');
      bgGrad.addColorStop(1, '#070402');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Globe placement: gracefully frames the right side on hero, drifts smoothly with scroll
    var mobile = w < 860;
    var cx = mobile ? w * 0.50 : w * (0.63 - Math.sin(scrollP * Math.PI) * 0.14);
    var cy = mobile ? h * 0.64 : h * (0.52 + Math.sin(scrollP * Math.PI * 2) * 0.05);
    var R = mobile ? Math.min(w, h) * 0.46 : Math.min(w * 0.36, h * 0.52);

    // 2. Subtle floating ambient specks
    ctx.fillStyle = isLight ? 'rgba(180, 96, 18, 0.16)' : 'rgba(251, 191, 36, 0.18)';
    for (var d = 0; d < DUST.length; d++) {
      var st = DUST[d];
      var sx = ((st.x + simTime * st.sp) % 1) * w;
      var sy = st.y * h + Math.sin(simTime * 0.8 + st.ph) * 6;
      ctx.beginPath();
      ctx.arc(sx, sy, st.r, 0, 6.2832);
      ctx.fill();
    }

    // 3. Atmospheric golden outer halo behind the globe
    var halo = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.48);
    if (isLight) {
      halo.addColorStop(0, 'rgba(245, 158, 11, 0.18)');
      halo.addColorStop(0.48, 'rgba(245, 158, 11, 0.10)');
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
    } else {
      halo.addColorStop(0, 'rgba(245, 158, 11, 0.20)');
      halo.addColorStop(0.45, 'rgba(234, 88, 12, 0.10)');
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
    }
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.48, 0, 6.2832);
    ctx.fill();

    // 4. Sculpted globe sphere body with subtle 3D inner shading & crisp Fresnel limb
    var sphereGrad = ctx.createRadialGradient(cx - R * 0.30, cy - R * 0.28, R * 0.1, cx, cy, R);
    if (isLight) {
      sphereGrad.addColorStop(0, 'rgba(255, 250, 240, 0.82)');
      sphereGrad.addColorStop(0.70, 'rgba(252, 232, 198, 0.65)');
      sphereGrad.addColorStop(1, 'rgba(235, 180, 112, 0.42)');
    } else {
      sphereGrad.addColorStop(0, 'rgba(42, 22, 10, 0.88)');
      sphereGrad.addColorStop(0.68, 'rgba(18, 10, 5, 0.92)');
      sphereGrad.addColorStop(1, 'rgba(58, 26, 8, 0.72)');
    }
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, 6.2832);
    ctx.fill();

    // Crisp Fresnel atmosphere rim stroke
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = isLight ? 'rgba(217, 119, 6, 0.30)' : 'rgba(251, 191, 36, 0.28)';
    ctx.stroke();

    // 5. Camera orientation: starts centered near Indonesia/Asia-Pacific (-108 deg), rotates smoothly
    var rotY = -1.92 - simTime * 0.12 - scrollP * 2.2 - (mx - 0.5) * 0.65;
    var rotX = 0.22 + (my - 0.5) * 0.45 + Math.sin(simTime * 0.22) * 0.04;
    var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    var cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    // Subtle orbital security equator ring tilting around the globe
    ctx.save();
    ctx.strokeStyle = isLight ? 'rgba(180, 88, 12, 0.11)' : 'rgba(251, 191, 36, 0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var g = 0; g <= 72; g++) {
      var ga = (g / 72) * Math.PI * 2;
      var gp = rotPoint([Math.cos(ga) * 1.16, 0, Math.sin(ga) * 1.16], cosY, sinY, cosX, sinX);
      var gx = cx + gp[0] * R, gy = cy - gp[1] * R;
      if (g === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
    }
    ctx.stroke();
    ctx.restore();

    // 6. Render crisp Retina 3D continent dots (back hemisphere faint, front bright & sharp)
    var backCol = isLight ? 'rgba(140, 82, 32, 0.11)' : 'rgba(245, 190, 120, 0.11)';
    ctx.fillStyle = backCol;
    ctx.beginPath();
    var frontBuckets = [[], [], []]; // 3 depth alpha tiers for crisp zero-allocation batching

    for (var i = 0; i < landPts.length; i++) {
      var lp = landPts[i];
      var rp = rotPoint(lp, cosY, sinY, cosX, sinX);
      var px = cx + rp[0] * R;
      var py = cy - rp[1] * R;
      if (rp[2] < 0) {
        ctx.moveTo(px + 0.9, py);
        ctx.arc(px, py, 0.9, 0, 6.2832);
      } else {
        var tier = rp[2] > 0.65 ? 2 : (rp[2] > 0.28 ? 1 : 0);
        frontBuckets[tier].push(px, py, 1.05 + rp[2] * 0.95);
      }
    }
    ctx.fill();

    var tierColors = isLight
      ? ['rgba(180, 92, 18, 0.38)', 'rgba(194, 94, 12, 0.64)', 'rgba(154, 62, 6, 0.88)']
      : ['rgba(245, 176, 86, 0.36)', 'rgba(251, 191, 36, 0.68)', 'rgba(255, 232, 182, 0.94)'];

    for (var tb = 0; tb < 3; tb++) {
      var arr = frontBuckets[tb];
      ctx.fillStyle = tierColors[tb];
      ctx.beginPath();
      for (var k = 0; k < arr.length; k += 3) {
        var bx = arr[k], by = arr[k + 1], br = arr[k + 2];
        ctx.moveTo(bx + br, by);
        ctx.arc(bx, by, br, 0, 6.2832);
      }
      ctx.fill();
    }

    // 7. Render live 3D Encrypted VPN Tunnel Arcs + racing golden data comets
    for (var a = 0; a < ARCS.length; a++) {
      var arc = ARCS[a];
      var pts = arc.pts;
      var prog = (simTime * arc.speed + arc.phase) % 1.35; // 0..1 travel, 1..1.35 cool-down ping
      var head = Math.min(1, prog);
      var tail = Math.max(0, prog - 0.42);
      if (tail >= 1) continue;

      // Project full faint static route path (front-facing segments only)
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = isLight ? 'rgba(217, 119, 6, 0.14)' : 'rgba(251, 191, 36, 0.13)';
      ctx.beginPath();
      var drawing = false;
      var projPts = new Array(pts.length);
      for (var s = 0; s < pts.length; s++) {
        var pr = rotPoint(pts[s], cosY, sinY, cosX, sinX);
        projPts[s] = pr;
        if (pr[2] > -0.18) {
          var ax = cx + pr[0] * R, ay = cy - pr[1] * R;
          if (!drawing) { ctx.moveTo(ax, ay); drawing = true; }
          else ctx.lineTo(ax, ay);
        } else {
          drawing = false;
        }
      }
      ctx.stroke();

      // Active blazing encrypted packet trail along the tunnel arc
      var sStart = Math.floor(tail * (pts.length - 1));
      var sEnd = Math.min(pts.length - 1, Math.ceil(head * (pts.length - 1)));
      if (sEnd > sStart) {
        var p0 = projPts[sStart], p1 = projPts[sEnd];
        if (p0[2] > -0.25 || p1[2] > -0.25) {
          var x0 = cx + p0[0] * R, y0 = cy - p0[1] * R;
          var x1 = cx + p1[0] * R, y1 = cy - p1[1] * R;
          var lg = ctx.createLinearGradient(x0, y0, x1, y1);
          if (arc.coral) {
            lg.addColorStop(0, 'rgba(240, 109, 68, 0)');
            lg.addColorStop(0.6, isLight ? 'rgba(220, 80, 41, 0.72)' : 'rgba(245, 116, 72, 0.85)');
            lg.addColorStop(1, isLight ? 'rgba(180, 48, 12, 1)' : 'rgba(255, 236, 194, 1)');
          } else {
            lg.addColorStop(0, 'rgba(245, 158, 11, 0)');
            lg.addColorStop(0.6, isLight ? 'rgba(217, 119, 6, 0.78)' : 'rgba(251, 191, 36, 0.90)');
            lg.addColorStop(1, isLight ? 'rgba(146, 64, 14, 1)' : 'rgba(255, 246, 214, 1)');
          }
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.strokeStyle = lg;
          ctx.beginPath();
          var activeDraw = false;
          for (var j = sStart; j <= sEnd; j++) {
            var pj = projPts[j];
            if (pj[2] > -0.18) {
              var jx = cx + pj[0] * R, jy = cy - pj[1] * R;
              if (!activeDraw) { ctx.moveTo(jx, jy); activeDraw = true; }
              else ctx.lineTo(jx, jy);
            } else {
              activeDraw = false;
            }
          }
          ctx.stroke();

          // Luminous packet head orb
          if (prog < 1 && p1[2] > -0.05) {
            ctx.fillStyle = isLight ? '#b45309' : '#fff5d6';
            ctx.beginPath();
            ctx.arc(x1, y1, 2.7, 0, 6.2832);
            ctx.fill();
            ctx.fillStyle = arc.coral ? 'rgba(240, 109, 68, 0.35)' : 'rgba(251, 191, 36, 0.38)';
            ctx.beginPath();
            ctx.arc(x1, y1, 7.5, 0, 6.2832);
            ctx.fill();
          }
        }
      }

      // Destination city radar ping ring when packet arrives
      if (prog >= 0.96 && prog <= 1.34) {
        var ringT = (prog - 0.96) / 0.38;
        var dest = rotPoint(arc.to.v, cosY, sinY, cosX, sinX);
        if (dest[2] > 0.05) {
          var dx = cx + dest[0] * R, dy = cy - dest[1] * R;
          ctx.strokeStyle = (arc.coral ? 'rgba(240, 109, 68,' : 'rgba(251, 191, 36,') + ((1 - ringT) * 0.72).toFixed(2) + ')';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(dx, dy, 3 + ringT * 18, 0, 6.2832);
          ctx.stroke();
        }
      }
    }

    // 8. Glowing VPN server hub beacons on the front hemisphere
    for (var hIdx = 0; hIdx < HUBS.length; hIdx++) {
      var hub = HUBS[hIdx];
      var hp = rotPoint(hub.v, cosY, sinY, cosX, sinX);
      if (hp[2] <= 0.04) continue;
      var hx = cx + hp[0] * R, hy = cy - hp[1] * R;
      var pulse = 0.65 + 0.35 * Math.sin(simTime * 2.8 + hIdx);
      ctx.fillStyle = isLight ? 'rgba(217, 119, 6, 0.24)' : 'rgba(251, 191, 36, 0.26)';
      ctx.beginPath();
      ctx.arc(hx, hy, (hub.hero ? 7.5 : 5.2) * pulse, 0, 6.2832);
      ctx.fill();
      ctx.fillStyle = isLight ? '#b45309' : '#fef0c7';
      ctx.beginPath();
      ctx.arc(hx, hy, hub.hero ? 2.8 : 2.1, 0, 6.2832);
      ctx.fill();
    }

    if (!motion.matches) raf = requestAnimationFrame(draw);
  }

  function kick() {
    if (!raf && !paused) {
      lastFrame = performance.now();
      raf = requestAnimationFrame(draw);
    }
  }

  window.addEventListener('vc-theme', function (e) {
    isLight = !!(e.detail && e.detail.theme === 'light');
    kick();
  });
  window.addEventListener('resize', function () { resize(); kick(); }, { passive: true });
  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX / Math.max(1, window.innerWidth);
    ty = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    paused = document.hidden;
    if (!paused) kick();
  });
  if (motion.addEventListener) {
    motion.addEventListener('change', function () { kick(); });
  }

  resize();
  updateScroll();
  kick();
})();
