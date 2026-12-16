/* Real-time GPU ambient gradient shader (WebGL1/2, zero dependencies).
   Rich domain-warped liquid amber / tangerine / coral / honey aurora ribbons
   that visibly breathe across the page, react subtly to pointer & scroll, and
   morph smoothly between Dark Mode and Light Mode. Capped internal resolution
   for locked 60fps with near-zero CPU/GPU load. Honors prefers-reduced-motion. */
(function () {
  'use strict';

  var canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  var gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
    preserveDrawingBuffer: false
  });
  if (!gl) {
    document.documentElement.classList.add('no-webgl');
    return;
  }

  var vsrc = [
    'attribute vec2 a_pos;',
    'varying vec2 v_uv;',
    'void main() {',
    '  v_uv = a_pos * 0.5 + 0.5;',
    '  gl_Position = vec4(a_pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var fsrc = [
    'precision mediump float;',
    'varying vec2 v_uv;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',
    'uniform float u_scroll;',
    'uniform float u_light;',
    '',
    'float hash(vec2 p) {',
    '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
    '}',
    '',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  f = f * f * (3.0 - 2.0 * f);',
    '  float a = hash(i);',
    '  float b = hash(i + vec2(1.0, 0.0));',
    '  float c = hash(i + vec2(0.0, 1.0));',
    '  float d = hash(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);',
    '}',
    '',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float amp = 0.52;',
    '  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);',
    '  for (int i = 0; i < 4; i++) {',
    '    v += amp * noise(p);',
    '    p = rot * p * 1.9 + vec2(1.7, 9.2);',
    '    amp *= 0.5;',
    '  }',
    '  return v;',
    '}',
    '',
    'void main() {',
    '  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);',
    '  vec2 uv = (v_uv - 0.5) * aspect;',
    '  float t = u_time * 0.22;',
    '',
    '  vec2 drift = vec2(sin(t * 0.35) * 0.14, -u_scroll * 0.55) + (u_mouse - 0.5) * 0.22;',
    '  vec2 p = uv * 1.25 + drift;',
    '',
    '  // lush two-stage domain warp for flowing aurora ribbons',
    '  vec2 q = vec2(',
    '    fbm(p + vec2(0.0, 0.0) + t * 0.42),',
    '    fbm(p + vec2(5.2, 1.3) - t * 0.34)',
    '  );',
    '  vec2 r = vec2(',
    '    fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 0.28),',
    '    fbm(p + 2.6 * q + vec2(8.3, 2.8) - t * 0.24)',
    '  );',
    '  float f = fbm(p + 2.2 * r);',
    '',
    '  // Moving large luminous gradient orbs that sweep smoothly through the field',
    '  vec2 orb1 = vec2(sin(t * 0.55) * 0.58, cos(t * 0.42) * 0.36);',
    '  vec2 orb2 = vec2(cos(t * 0.38) * 0.62, sin(t * 0.52) * 0.40);',
    '  float g1 = exp(-length(uv - orb1) * 1.65);',
    '  float g2 = exp(-length(uv - orb2) * 1.85);',
    '',
    '  // DARK palette: deep obsidian -> rich espresso -> molten copper -> bright amber + coral',
    '  vec3 dBase   = vec3(0.048, 0.025, 0.014);',
    '  vec3 dMid    = vec3(0.220, 0.092, 0.026);',
    '  vec3 dCopper = vec3(0.580, 0.230, 0.045);',
    '  vec3 dAmber  = vec3(0.980, 0.620, 0.080);',
    '  vec3 dCoral  = vec3(0.920, 0.330, 0.200);',
    '',
    '  vec3 darkCol = mix(dBase, dMid, smoothstep(0.14, 0.62, f));',
    '  darkCol = mix(darkCol, dCopper, smoothstep(0.36, 0.84, q.x * 0.55 + f * 0.55) * 0.82);',
    '  darkCol += dAmber * (smoothstep(0.50, 0.92, r.y * 0.55 + f * 0.55) * 0.42 + g1 * 0.30);',
    '  darkCol += dCoral * (smoothstep(0.55, 0.94, q.y * r.x) * 0.32 + g2 * 0.22);',
    '',
    '  // LIGHT palette: sunlit warm ivory -> honey cream -> soft apricot -> golden mango blush',
    '  vec3 lBase    = vec3(0.992, 0.972, 0.938);',
    '  vec3 lCream   = vec3(0.992, 0.928, 0.835);',
    '  vec3 lApricot = vec3(0.995, 0.820, 0.615);',
    '  vec3 lGold    = vec3(0.990, 0.740, 0.330);',
    '  vec3 lPeach   = vec3(0.988, 0.680, 0.560);',
    '',
    '  vec3 lightCol = mix(lBase, lCream, smoothstep(0.16, 0.68, f));',
    '  lightCol = mix(lightCol, lApricot, smoothstep(0.40, 0.88, q.x * 0.55 + f * 0.55) * 0.62);',
    '  lightCol = mix(lightCol, lGold, (smoothstep(0.52, 0.92, r.y * 0.55 + f * 0.55) * 0.38 + g1 * 0.34));',
    '  lightCol = mix(lightCol, lPeach, (smoothstep(0.56, 0.94, q.y * r.x) * 0.26 + g2 * 0.24));',
    '',
    '  vec3 col = mix(darkCol, lightCol, u_light);',
    '',
    '  // Interactive pointer radiance',
    '  vec2 mPos = (u_mouse - 0.5) * aspect;',
    '  float mGlow = exp(-length(uv - mPos) * 2.2);',
    '  col += mix(vec3(0.99, 0.68, 0.16) * 0.20, vec3(0.99, 0.72, 0.24) * 0.10, u_light) * mGlow;',
    '',
    '  // Gentle vignette in dark mode only so light mode stays bright & airy',
    '  float vig = 1.0 - smoothstep(0.42, 1.48, length(uv * vec2(0.82, 1.0)));',
    '  col *= mix(mix(0.68, 1.0, vig), 1.0, u_light);',
    '',
    '  // Fine grain dithering for silk-smooth 8-bit gradients',
    '  float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.012;',
    '  col = clamp(col + grain, 0.0, 1.0);',
    '',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function compile(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
  }

  var vs = compile(gl.VERTEX_SHADER, vsrc);
  var fs = compile(gl.FRAGMENT_SHADER, fsrc);
  if (!vs || !fs) return;

  var prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  var uRes = gl.getUniformLocation(prog, 'u_res');
  var uTime = gl.getUniformLocation(prog, 'u_time');
  var uMouse = gl.getUniformLocation(prog, 'u_mouse');
  var uScroll = gl.getUniformLocation(prog, 'u_scroll');
  var uLight = gl.getUniformLocation(prog, 'u_light');

  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mx = 0.65, my = 0.34, tx = 0.65, ty = 0.34;
  var scrollP = 0, targetScroll = 0;
  var isLight = document.documentElement.getAttribute('data-theme') === 'light';
  var lightMix = isLight ? 1.0 : 0.0, targetLight = lightMix;
  var raf = 0, start = performance.now(), paused = false;

  function resize() {
    var scale = window.innerWidth < 768 ? 0.40 : 0.50;
    var w = Math.max(200, Math.round(window.innerWidth * scale));
    var h = Math.max(160, Math.round(window.innerHeight * scale));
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

  function render(now) {
    raf = 0;
    if (paused) return;
    mx += (tx - mx) * 0.045;
    my += (ty - my) * 0.045;
    scrollP += (targetScroll - scrollP) * 0.06;
    lightMix += (targetLight - lightMix) * 0.09;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, motion.matches ? 5.4 : (now - start) * 0.001);
    gl.uniform2f(uMouse, mx, 1.0 - my);
    gl.uniform1f(uScroll, scrollP);
    gl.uniform1f(uLight, lightMix);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!motion.matches || Math.abs(targetLight - lightMix) > 0.005) {
      raf = requestAnimationFrame(render);
    }
  }

  function kick() {
    if (!raf && !paused) raf = requestAnimationFrame(render);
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
