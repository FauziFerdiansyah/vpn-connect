/* Real-time GPU Silk Mesh & Refracted Light Ribbon Shader (WebGL, zero deps).
   Clean analytic silk waves + luminous glass-caustic arcs (zero muddy smoke),
   morphing smoothly between Dark Mode (velvet obsidian, molten amber, gold,
   warm coral) and Light Mode (champagne ivory, sunlit honey, peach silk).
   Analytic math runs ~3x lighter than FBM noise -> silky 60fps everywhere. */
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
    'precision highp float;',
    'varying vec2 v_uv;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',
    'uniform float u_scroll;',
    'uniform float u_light;',
    '',
    'float dither(vec2 p) {',
    '  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;',
    '}',
    '',
    '// Smooth silk wave ribbon intensity along a curved sweeping path',
    'float ribbon(vec2 p, float freq, float amp, float phase, float width, float yOff) {',
    '  float wave = sin(p.x * freq + phase) * amp',
    '             + cos(p.x * (freq * 0.53) - phase * 0.72) * (amp * 0.55);',
    '  float d = abs(p.y - yOff - wave);',
    '  return exp(-(d * d) / (width * width));',
    '}',
    '',
    'void main() {',
    '  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);',
    '  vec2 uv = (v_uv - 0.5) * aspect;',
    '  float t = u_time * 0.42;',
    '',
    '  // Smooth cursor + scroll parallax warp (clean & liquid, zero noise)',
    '  vec2 m = (u_mouse - 0.5) * aspect;',
    '  vec2 p = uv;',
    '  p.y += u_scroll * 0.34;',
    '  float mDist = length(uv - m);',
    '  p += (uv - m) * exp(-mDist * 2.1) * -0.09;',
    '',
    '  // Rotate space slightly for sweeping diagonal editorial composition',
    '  float ca = 0.94, sa = -0.34;',
    '  vec2 rp = mat2(ca, -sa, sa, ca) * p;',
    '',
    '  // Four layered flowing silk light ribbons with harmonic shimmer',
    '  float r1 = ribbon(rp, 1.55, 0.22,  t * 0.65, 0.36, -0.18);',
    '  float r2 = ribbon(rp, 2.10, 0.16, -t * 0.52 + 1.8, 0.24,  0.14);',
    '  float r3 = ribbon(rp, 1.20, 0.26,  t * 0.38 + 3.4, 0.48,  0.34);',
    '  // Crisp caustic highlight filament riding the crest of ribbon 2',
    '  float caustic = ribbon(rp, 2.10, 0.16, -t * 0.52 + 1.8, 0.055, 0.14);',
    '  float caustic2 = ribbon(rp, 1.55, 0.22,  t * 0.65, 0.070, -0.18);',
    '',
    '  // Broad orbital studio key-lights (Stripe / Apple mesh sheen)',
    '  vec2 k1 = vec2( 0.58 + sin(t * 0.36) * 0.24,  0.30 + cos(t * 0.29) * 0.18);',
    '  vec2 k2 = vec2(-0.56 + cos(t * 0.31) * 0.22, -0.26 + sin(t * 0.37) * 0.20);',
    '  vec2 k3 = vec2( 0.08 + sin(t * 0.24) * 0.30,  0.48 + cos(t * 0.22) * 0.12);',
    '  float l1 = exp(-dot(uv - k1, uv - k1) * 1.45);',
    '  float l2 = exp(-dot(uv - k2, uv - k2) * 1.65);',
    '  float l3 = exp(-dot(uv - k3, uv - k3) * 1.90);',
    '',
    '  // ---- DARK MODE: deep midnight obsidian + molten gold, amber silk, coral-rose edge ----',
    '  vec3 dBg     = mix(vec3(0.032, 0.020, 0.014), vec3(0.075, 0.036, 0.018), smoothstep(-0.6, 0.7, v_uv.y));',
    '  vec3 dAmber  = vec3(0.98, 0.58, 0.08);',
    '  vec3 dGold   = vec3(1.00, 0.78, 0.28);',
    '  vec3 dCoral  = vec3(0.94, 0.30, 0.24);',
    '  vec3 dPlum   = vec3(0.38, 0.11, 0.22);',
    '',
    '  vec3 darkCol = dBg;',
    '  darkCol += dAmber * (r1 * 0.25 + l1 * 0.26);',
    '  darkCol += dCoral * (r2 * 0.22 + l2 * 0.20);',
    '  darkCol += dPlum  * (r3 * 0.26 + l3 * 0.20);',
    '  darkCol += dGold  * (caustic * 0.22 + caustic2 * 0.15);',
    '  // Soft interactive pointer specular reflection',
    '  darkCol += vec3(1.0, 0.72, 0.26) * exp(-mDist * 2.4) * 0.13;',
    '',
    '  // Subtle radial focus framing for crisp text contrast',
    '  float dVig = 1.0 - smoothstep(0.45, 1.55, length(uv * vec2(0.78, 1.0)));',
    '  darkCol *= mix(0.72, 1.0, dVig);',
    '',
    '  // ---- LIGHT MODE: pearlescent champagne silk + golden honey & rose-apricot ribbons ----',
    '  vec3 lBg     = mix(vec3(0.996, 0.980, 0.955), vec3(0.992, 0.952, 0.892), v_uv.y);',
    '  vec3 lHoney  = vec3(0.99, 0.74, 0.28);',
    '  vec3 lPeach  = vec3(0.99, 0.62, 0.48);',
    '  vec3 lCream  = vec3(1.00, 0.96, 0.86);',
    '  vec3 lRose   = vec3(0.97, 0.72, 0.76);',
    '',
    '  vec3 lightCol = lBg;',
    '  lightCol = mix(lightCol, lHoney, clamp(r1 * 0.28 + l1 * 0.34, 0.0, 0.52));',
    '  lightCol = mix(lightCol, lPeach, clamp(r2 * 0.24 + l2 * 0.24, 0.0, 0.42));',
    '  lightCol = mix(lightCol, lRose,  clamp(r3 * 0.20 + l3 * 0.18, 0.0, 0.32));',
    '  lightCol = mix(lightCol, lCream, clamp(caustic * 0.45 + caustic2 * 0.32, 0.0, 0.60));',
    '  lightCol = mix(lightCol, vec3(1.0, 0.88, 0.62), exp(-mDist * 2.5) * 0.18);',
    '',
    '  vec3 col = mix(darkCol, lightCol, u_light);',
    '  // Ultra-clean 8-bit dither (no banding, no visible grain)',
    '  col = clamp(col + dither(gl_FragCoord.xy) / 255.0, 0.0, 1.0);',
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
    var scale = window.innerWidth < 768 ? 0.50 : 0.65;
    var w = Math.max(240, Math.round(window.innerWidth * scale));
    var h = Math.max(180, Math.round(window.innerHeight * scale));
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
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    scrollP += (targetScroll - scrollP) * 0.07;
    lightMix += (targetLight - lightMix) * 0.09;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, motion.matches ? 2.4 : (now - start) * 0.001);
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
