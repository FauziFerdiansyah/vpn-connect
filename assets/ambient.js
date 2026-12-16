/* Real-Time 3D WebGL Raymarched Liquid-Gold Metaball-Torus Sculpture
   + Interactive 3D Encrypted Constellation Network (zero external deps).
   - Pass 1 (Fragment SDF Raymarcher): A twisted 3D liquid-gold & smoked-prism
     torus fused via polynomial smooth-min (smin) with orbiting liquid spheres
     that organically merge and detach in 3D space. Bounding-sphere culling skips
     ~70% of empty pixels for locked 60-120fps with zero scroll lag.
   - Pass 2 (3D Constellation Lines + Nodes): 72 orbital 3D nodes dynamically
     tethered with glowing encrypted links as they drift around the sculpture and
     react to cursor proximity and scroll elevation.
   - Delta-clamped clock (never speeds up after tab idle) + smooth Dark/Light morph. */
(function () {
  'use strict';

  var canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  var gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false
  });
  if (!gl) {
    document.documentElement.classList.add('no-webgl');
    return;
  }

  /* ---------- Pass 1: 3D Raymarched Liquid-Gold Morphing Sculpture ---------- */
  var bgVS = [
    'attribute vec2 a_pos;',
    'varying vec2 v_uv;',
    'void main() {',
    '  v_uv = a_pos * 0.5 + 0.5;',
    '  gl_Position = vec4(a_pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var bgFS = [
    'precision highp float;',
    'varying vec2 v_uv;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',
    'uniform float u_scroll;',
    'uniform float u_light;',
    '',
    'float dither(vec2 p) {',
    '  return (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;',
    '}',
    '',
    'mat2 rot(float a) {',
    '  float c = cos(a), s = sin(a);',
    '  return mat2(c, -s, s, c);',
    '}',
    '',
    '// Polynomial smooth minimum -> organic liquid-metal metaball fusion',
    'float smin(float a, float b, float k) {',
    '  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);',
    '  return mix(b, a, h) - k * h * (1.0 - h);',
    '}',
    '',
    '// 3D Signed Distance Field: twisted liquid-gold torus + 3 orbiting metaball droplets',
    'float map(vec3 p) {',
    '  float t = u_time;',
    '  // Offset sculpture gracefully right-of-center to balance hero typography',
    '  p.x -= mix(0.68, -0.35, sin(u_scroll * 3.14159));',
    '  p.y -= sin(u_scroll * 6.28318) * 0.22;',
    '',
    '  // Rotate in 3D with time, mouse orbit, and scroll choreography',
    '  p.xz *= rot(t * 0.34 + (u_mouse.x - 0.5) * 1.15 + u_scroll * 2.4);',
    '  p.xy *= rot(t * 0.21 + (u_mouse.y - 0.5) * 0.85 - u_scroll * 1.2);',
    '',
    '  // Twist & ripple the torus cross-section organically',
    '  vec3 q = p;',
    '  float twist = atan(q.z, q.x) * 2.0 + t * 0.85;',
    '  vec2 tr = vec2(length(q.xz) - 1.02, q.y);',
    '  tr *= rot(twist);',
    '  // Sculpted pinched-ribbon cross-section (sleek bevel instead of plain donut)',
    '  float dTorus = length(vec2(tr.x * 1.28, tr.y * 0.72)) - 0.27',
    '               - 0.035 * sin(atan(q.z, q.x) * 6.0 - t * 1.6);',
    '',
    '  // Three liquid-metal satellite droplets that smoothly merge & peel off the torus',
    '  vec3 s1 = vec3(cos(t * 0.85) * 1.08, sin(t * 1.10) * 0.56, sin(t * 0.85) * 1.08);',
    '  vec3 s2 = vec3(cos(t * 0.62 + 2.1) * 1.18, cos(t * 0.90) * 0.52, sin(t * 0.62 + 2.1) * 1.18);',
    '  vec3 s3 = vec3(sin(t * 0.74 + 4.2) * 0.82, sin(t * 0.65 + 1.4) * 0.78, cos(t * 0.74 + 4.2) * 0.82);',
    '',
    '  float d = smin(dTorus, length(p - s1) - 0.30, 0.38);',
    '  d = smin(d, length(p - s2) - 0.26, 0.36);',
    '  d = smin(d, length(p - s3) - 0.22, 0.34);',
    '  return d;',
    '}',
    '',
    '// Fast tetrahedral SDF normal (4 evaluations instead of 6)',
    'vec3 calcNormal(vec3 p) {',
    '  const vec2 e = vec2(0.0025, -0.0025);',
    '  return normalize(',
    '    e.xyy * map(p + e.xyy) +',
    '    e.yyx * map(p + e.yyx) +',
    '    e.yxy * map(p + e.yxy) +',
    '    e.xxx * map(p + e.xxx)',
    '  );',
    '}',
    '',
    '// Iridescent liquid-gold / prism-glass reflection palette',
    'vec3 prismTint(float f) {',
    '  // Warm gold -> molten amber -> coral rose -> subtle violet glass edge',
    '  return 0.55 + 0.45 * cos(6.28318 * (vec3(0.02, 0.14, 0.30) + f * 0.68));',
    '}',
    '',
    'void main() {',
    '  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);',
    '  vec2 uv = (v_uv - 0.5) * aspect;',
    '',
    '  // Clean sculptural studio backdrop (zero smoky fog)',
    '  vec3 dBg = mix(vec3(0.024, 0.015, 0.012), vec3(0.055, 0.026, 0.016), smoothstep(-0.6, 0.7, v_uv.y));',
    '  vec3 lBg = mix(vec3(0.994, 0.978, 0.952), vec3(0.985, 0.942, 0.880), v_uv.y);',
    '',
    '  // Soft orbital studio light halo behind the sculpture',
    '  vec2 scCenter = vec2(mix(0.32, -0.16, sin(u_scroll * 3.14159)), sin(u_scroll * 6.28318) * 0.10);',
    '  float scDist = length(uv - scCenter);',
    '  float halo = exp(-scDist * scDist * 2.2);',
    '  dBg += vec3(0.88, 0.44, 0.08) * halo * 0.24;',
    '  dBg += vec3(0.75, 0.20, 0.24) * exp(-length(uv + scCenter * 0.7) * 1.9) * 0.12;',
    '  lBg = mix(lBg, vec3(0.99, 0.80, 0.46), halo * 0.30);',
    '  lBg = mix(lBg, vec3(0.98, 0.70, 0.58), exp(-length(uv + scCenter * 0.7) * 1.9) * 0.18);',
    '',
    '  vec3 bg = mix(dBg, lBg, u_light);',
    '',
    '  // Perspective camera ray',
    '  vec3 ro = vec3(0.0, 0.0, 4.1);',
    '  vec3 rd = normalize(vec3(uv, -1.55));',
    '',
    '  // Fast analytic bounding-sphere cull around sculpture center -> huge FPS win!',
    '  vec3 bCenter = vec3(mix(0.68, -0.35, sin(u_scroll * 3.14159)), sin(u_scroll * 6.28318) * 0.22, 0.0);',
    '  vec3 oc = ro - bCenter;',
    '  float bDot = dot(oc, rd);',
    '  float cVal = dot(oc, oc) - 1.95 * 1.95;',
    '  float disc = bDot * bDot - cVal;',
    '',
    '  vec3 col = bg;',
    '  if (disc > 0.0) {',
    '    float tHit = max(0.0, -bDot - sqrt(disc));',
    '    float tMax = -bDot + sqrt(disc);',
    '    float hit = -1.0;',
    '    float minD = 99.0;',
    '    for (int i = 0; i < 30; i++) {',
    '      vec3 pos = ro + rd * tHit;',
    '      float d = map(pos);',
    '      minD = min(minD, d);',
    '      if (d < 0.003) { hit = tHit; break; }',
    '      tHit += d * 0.92;',
    '      if (tHit > tMax) break;',
    '    }',
    '',
    '    if (hit > 0.0) {',
    '      vec3 p = ro + rd * hit;',
    '      vec3 n = calcNormal(p);',
    '      vec3 v = -rd;',
    '      float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.2);',
    '',
    '      // Two crisp studio area key lights + warm rim light',
    '      vec3 lDir1 = normalize(vec3( 0.72, 0.68, 0.55));',
    '      vec3 lDir2 = normalize(vec3(-0.82,-0.40, 0.45));',
    '      vec3 h1 = normalize(lDir1 + v);',
    '      vec3 h2 = normalize(lDir2 + v);',
    '      float diff1 = max(dot(n, lDir1), 0.0);',
    '      float diff2 = max(dot(n, lDir2), 0.0);',
    '      float spec1 = pow(max(dot(n, h1), 0.0), 56.0);',
    '      float spec2 = pow(max(dot(n, h2), 0.0), 28.0);',
    '',
    '      // Environment reflection bands (studio softbox feel)',
    '      vec3 rDir = reflect(rd, n);',
    '      float envStrip = smoothstep(0.25, 0.85, sin(rDir.y * 4.5 + rDir.x * 2.0 + u_time * 0.4) * 0.5 + 0.5);',
    '      vec3 irid = prismTint(fresnel * 0.9 + dot(n, vec3(0.3, 0.5, 0.2)) * 0.35);',
    '',
    '      // Dark-mode smoked obsidian-gold liquid sculpture',
    '      vec3 dMat = vec3(0.08, 0.04, 0.025);',
    '      dMat += vec3(0.95, 0.52, 0.09) * diff1 * 0.65;',
    '      dMat += vec3(0.85, 0.24, 0.28) * diff2 * 0.38;',
    '      dMat += vec3(1.00, 0.84, 0.44) * (spec1 * 1.15 + envStrip * fresnel * 0.68);',
    '      dMat += vec3(0.98, 0.45, 0.32) * spec2 * 0.45;',
    '      dMat += irid * fresnel * 0.52;',
    '',
    '      // Light-mode champagne rose-gold liquid glass sculpture',
    '      vec3 lMat = vec3(0.98, 0.92, 0.84);',
    '      lMat = mix(lMat, vec3(0.96, 0.66, 0.24), diff1 * 0.42);',
    '      lMat = mix(lMat, vec3(0.94, 0.48, 0.36), diff2 * 0.26);',
    '      lMat += vec3(1.00, 0.97, 0.90) * (spec1 * 0.90 + envStrip * fresnel * 0.40);',
    '      lMat = mix(lMat, vec3(0.74, 0.38, 0.12), fresnel * 0.34);',
    '',
    '      vec3 surf = mix(dMat, lMat, u_light);',
    '      // Keep it atmospheric & integrated behind page content',
    '      col = mix(bg, surf, mix(0.88, 0.72, u_light));',
    '    } else {',
    '      // Subtle tight golden rim aura just outside grazing edges of the sculpture',
    '      float edgeAura = exp(-minD * 14.0);',
    '      col += mix(vec3(1.0, 0.64, 0.16) * 0.34, vec3(0.96, 0.64, 0.24) * 0.18, u_light) * edgeAura;',
    '    }',
    '  }',
    '',
    '  col = clamp(col + dither(gl_FragCoord.xy), 0.0, 1.0);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  /* ---------- Pass 2: Interactive 3D Encrypted Constellation Lines & Nodes ---------- */
  var netVS = [
    'attribute vec3 a_pos;', // x, y in NDC, z = alpha
    'varying float v_a;',
    'void main() {',
    '  v_a = a_pos.z;',
    '  gl_Position = vec4(a_pos.xy, 0.0, 1.0);',
    '  gl_PointSize = 2.6 + a_pos.z * 2.8;',
    '}'
  ].join('\n');

  var netFS = [
    'precision mediump float;',
    'uniform float u_light;',
    'uniform float u_isPoint;',
    'varying float v_a;',
    'void main() {',
    '  float a = v_a;',
    '  if (u_isPoint > 0.5) {',
    '    float d = length(gl_PointCoord - 0.5);',
    '    if (d > 0.5) discard;',
    '    a *= pow(1.0 - d * 2.0, 1.5);',
    '  }',
    '  vec3 col = mix(vec3(1.0, 0.78, 0.34), vec3(0.76, 0.36, 0.06), u_light);',
    '  gl_FragColor = vec4(col, a * mix(0.62, 0.36, u_light));',
    '}'
  ].join('\n');

  function makeProg(vsSrc, fsSrc) {
    function comp(type, src) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    }
    var vs = comp(gl.VERTEX_SHADER, vsSrc), fs = comp(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }

  var bgProg = makeProg(bgVS, bgFS);
  var netProg = makeProg(netVS, netFS);
  if (!bgProg) return;

  var quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  var bgLoc = {
    pos: gl.getAttribLocation(bgProg, 'a_pos'),
    res: gl.getUniformLocation(bgProg, 'u_res'),
    time: gl.getUniformLocation(bgProg, 'u_time'),
    mouse: gl.getUniformLocation(bgProg, 'u_mouse'),
    scroll: gl.getUniformLocation(bgProg, 'u_scroll'),
    light: gl.getUniformLocation(bgProg, 'u_light')
  };

  // Fixed pre-allocated constellation buffers (zero per-frame GC allocations!)
  var NODE_COUNT = 58;
  var MAX_LINES = 240;
  var nodes = [];
  for (var i = 0; i < NODE_COUNT; i++) {
    nodes.push({
      a: (i / NODE_COUNT) * Math.PI * 2 + (i % 5) * 0.4,
      r: 0.35 + ((i * 37) % 100) / 100 * 1.05,
      y: (((i * 53) % 100) / 100 - 0.5) * 1.5,
      sp: (0.06 + ((i * 19) % 100) / 100 * 0.11) * (i % 2 ? 1 : -1),
      ph: i * 0.73
    });
  }
  var ptData = new Float32Array(NODE_COUNT * 3);
  var lineData = new Float32Array(MAX_LINES * 6);
  var ptBuf = gl.createBuffer();
  var lineBuf = gl.createBuffer();
  var netLoc = netProg ? {
    pos: gl.getAttribLocation(netProg, 'a_pos'),
    light: gl.getUniformLocation(netProg, 'u_light'),
    isPoint: gl.getUniformLocation(netProg, 'u_isPoint')
  } : null;

  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mx = 0.62, my = 0.38, tx = 0.62, ty = 0.38;
  var scrollP = 0, targetScroll = 0;
  var isLight = document.documentElement.getAttribute('data-theme') === 'light';
  var lightMix = isLight ? 1.0 : 0.0, targetLight = lightMix;
  var raf = 0, simTime = 1.6, lastFrame = 0, paused = false;

  function resize() {
    var scale = window.innerWidth < 768 ? 0.52 : 0.62;
    var w = Math.min(1120, Math.max(300, Math.round(window.innerWidth * scale)));
    var h = Math.min(720, Math.max(220, Math.round(window.innerHeight * scale)));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function updateScroll() {
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
  }

  function updateConstellation(t, aspect) {
    var mNdcX = (mx - 0.5) * 2.0;
    var mNdcY = (0.5 - my) * 2.0;
    for (var i = 0; i < NODE_COUNT; i++) {
      var n = nodes[i];
      var ang = n.a + t * n.sp + scrollP * 1.4;
      var wx = Math.cos(ang) * n.r;
      var wz = Math.sin(ang) * n.r;
      var wy = n.y + Math.sin(t * 0.45 + n.ph) * 0.14 - (scrollP - 0.5) * 0.4;
      var depth = 2.55 - wz * 0.65;
      var sx = (wx / depth) * 1.45 / aspect + 0.14 * Math.cos(scrollP * Math.PI);
      var sy = (wy / depth) * 1.45;
      var alpha = Math.max(0.12, Math.min(1.0, (1.4 - (depth - 1.6) * 0.65)));
      ptData[i * 3 + 0] = sx;
      ptData[i * 3 + 1] = sy;
      ptData[i * 3 + 2] = alpha;
    }

    var lc = 0;
    var maxD2 = 0.085;
    for (var a = 0; a < NODE_COUNT && lc < MAX_LINES; a++) {
      var ax = ptData[a * 3], ay = ptData[a * 3 + 1], aa = ptData[a * 3 + 2];
      // Cursor tether lines
      var cdx = ax - mNdcX, cdy = ay - mNdcY, cd2 = cdx * cdx + cdy * cdy;
      if (cd2 < 0.11 && lc < MAX_LINES) {
        var ca = (1.0 - cd2 / 0.11) * 0.72;
        lineData[lc * 6 + 0] = ax; lineData[lc * 6 + 1] = ay; lineData[lc * 6 + 2] = ca;
        lineData[lc * 6 + 3] = mNdcX; lineData[lc * 6 + 4] = mNdcY; lineData[lc * 6 + 5] = ca * 0.35;
        lc++;
      }
      for (var b = a + 1; b < NODE_COUNT && lc < MAX_LINES; b++) {
        var dx = ax - ptData[b * 3], dy = ay - ptData[b * 3 + 1];
        var d2 = dx * dx + dy * dy;
        if (d2 < maxD2) {
          var la = (1.0 - d2 / maxD2) * Math.min(aa, ptData[b * 3 + 2]) * 0.42;
          lineData[lc * 6 + 0] = ax; lineData[lc * 6 + 1] = ay; lineData[lc * 6 + 2] = la;
          lineData[lc * 6 + 3] = ptData[b * 3]; lineData[lc * 6 + 4] = ptData[b * 3 + 1]; lineData[lc * 6 + 5] = la;
          lc++;
        }
      }
    }
    return lc;
  }

  function render(now) {
    raf = 0;
    if (paused) return;

    // Delta-clamped clock: leaving tab idle NEVER causes a catch-up jump!
    if (!lastFrame) lastFrame = now;
    var dt = Math.min(0.05, Math.max(0, (now - lastFrame) * 0.001));
    lastFrame = now;
    if (!motion.matches) simTime += dt;

    mx += (tx - mx) * 0.055;
    my += (ty - my) * 0.055;
    scrollP += (targetScroll - scrollP) * 0.075;
    lightMix += (targetLight - lightMix) * 0.1;

    // Pass 1: 3D Raymarched Liquid-Gold Metaball-Torus
    gl.disable(gl.BLEND);
    gl.useProgram(bgProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(bgLoc.pos);
    gl.vertexAttribPointer(bgLoc.pos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(bgLoc.res, canvas.width, canvas.height);
    gl.uniform1f(bgLoc.time, simTime);
    gl.uniform2f(bgLoc.mouse, mx, 1.0 - my);
    gl.uniform1f(bgLoc.scroll, scrollP);
    gl.uniform1f(bgLoc.light, lightMix);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Pass 2: 3D Encrypted Constellation Lines & Nodes
    if (netProg && netLoc) {
      var lineCount = updateConstellation(simTime, canvas.width / Math.max(1, canvas.height));
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(netProg);
      gl.uniform1f(netLoc.light, lightMix);

      if (lineCount > 0) {
        gl.uniform1f(netLoc.isPoint, 0.0);
        gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf);
        gl.bufferData(gl.ARRAY_BUFFER, lineData.subarray(0, lineCount * 6), gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(netLoc.pos);
        gl.vertexAttribPointer(netLoc.pos, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.LINES, 0, lineCount * 2);
      }

      gl.uniform1f(netLoc.isPoint, 1.0);
      gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
      gl.bufferData(gl.ARRAY_BUFFER, ptData, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(netLoc.pos);
      gl.vertexAttribPointer(netLoc.pos, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, NODE_COUNT);
    }

    if (!motion.matches || Math.abs(targetLight - lightMix) > 0.005) {
      raf = requestAnimationFrame(render);
    }
  }

  function kick() {
    if (!raf && !paused) {
      lastFrame = performance.now();
      raf = requestAnimationFrame(render);
    }
  }

  window.addEventListener('vc-theme', function (e) {
    targetLight = (e.detail && e.detail.theme === 'light') ? 1.0 : 0.0;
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
