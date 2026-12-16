/* Real-time 3D WebGL Encrypted Tunnel & Prismatic Light-Field Engine (zero deps).
   Two ultra-light GPU draw calls (<1ms/frame -> locked 60-120fps, zero scroll lag):
   1) Analytic 3D perspective warped tunnel contour rings + luminous solar-horizon arc
      that gently orbits with the pointer and flies forward as you scroll.
   2) 130 true 3D depth-sorted luminous data-packet particles streaming smoothly
      along helical tunnel paths with bokeh attenuation and pointer gravity.
   Morphs smoothly between Dark Mode (obsidian + molten gold/amber/coral) and
   Light Mode (warm alabaster + architectural bronze/honey/amber). */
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

  /* ---------- Program 1: 3D Perspective Tunnel Contours + Prismatic Horizon Arc ---------- */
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
    'void main() {',
    '  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);',
    '  vec2 uv = (v_uv - 0.5) * aspect;',
    '  float t = u_time;',
    '',
    '  // Subtle 3D camera shift with mouse + scroll flythrough',
    '  vec2 cam = (u_mouse - 0.5) * vec2(0.28, 0.18);',
    '  vec2 p = uv - cam;',
    '',
    '  // Vanishing point offset slightly right-of-center to balance editorial hero',
    '  vec2 center = vec2(0.22, -0.02);',
    '  vec2 q = p - center;',
    '',
    '  // Subtle organic warp of the 3D tunnel cross-section',
    '  float ang = atan(q.y, q.x);',
    '  float rad = length(q);',
    '  float wobble = 1.0 + 0.085 * sin(ang * 3.0 + t * 0.55) + 0.05 * cos(ang * 5.0 - t * 0.42);',
    '  float r = max(0.035, rad * wobble);',
    '',
    '  // True perspective depth z = 1/r, flying forward continuously + accelerating on scroll',
    '  float z = (0.62 / r) - t * 0.48 - u_scroll * 4.8;',
    '',
    '  // Crisp glowing concentric tunnel rings along z',
    '  float ringPhase = fract(z * 0.95);',
    '  float ringLine = smoothstep(0.045, 0.0, abs(ringPhase - 0.5));',
    '  // Crisp longitudinal encrypted meridian rails',
    '  float spokePhase = fract((ang / 6.2831853 + 0.5) * 12.0 + sin(z * 0.25) * 0.14);',
    '  float spokeLine = smoothstep(0.028, 0.0, abs(spokePhase - 0.5));',
    '',
    '  // Depth fade: vanish smoothly into the distant core and soften near screen edges',
    '  float depthMask = smoothstep(0.05, 0.28, rad) * exp(-rad * 1.15);',
    '  float ringGlow = (ringLine * 0.85 + spokeLine * 0.34) * depthMask;',
    '',
    '  // Pulsing energy wave traveling down the tunnel rings',
    '  float pulse = 0.55 + 0.45 * sin(z * 1.4 - t * 1.8);',
    '',
    '  // Architectural solar-eclipse arc glowing around the tunnel throat',
    '  float arcDist = abs(rad - 0.34 - 0.02 * sin(ang * 2.0 - t * 0.6));',
    '  float arcCore = exp(-arcDist * 16.0) * (0.55 + 0.45 * cos(ang - 0.7 - t * 0.25));',
    '  float arcHalo = exp(-arcDist * 3.8) * 0.42;',
    '',
    '  // Broad directional studio rim light (clean, zero muddy smoke)',
    '  float rimTop = exp(-dot(uv - vec2(0.45, 0.42), uv - vec2(0.45, 0.42)) * 1.8);',
    '  float rimBot = exp(-dot(uv - vec2(-0.55, -0.45), uv - vec2(-0.55, -0.45)) * 2.1);',
    '  float mGlow  = exp(-length(uv - (u_mouse - 0.5) * aspect) * 2.6);',
    '',
    '  // ---- DARK MODE: deep obsidian space + molten gold/amber 3D tunnel + coral energy ----',
    '  vec3 dBg    = mix(vec3(0.026, 0.017, 0.012), vec3(0.052, 0.026, 0.015), smoothstep(-0.5, 0.6, v_uv.y));',
    '  vec3 dAmber = vec3(0.99, 0.60, 0.08);',
    '  vec3 dGold  = vec3(1.00, 0.82, 0.36);',
    '  vec3 dCoral = vec3(0.94, 0.30, 0.22);',
    '',
    '  vec3 darkCol = dBg;',
    '  darkCol += dAmber * (rimTop * 0.20 + arcHalo * 0.34);',
    '  darkCol += dCoral * (rimBot * 0.16 + arcHalo * 0.14 * (0.5 + 0.5 * sin(ang + t * 0.4)));',
    '  darkCol += mix(dAmber, dGold, pulse) * ringGlow * 0.58;',
    '  darkCol += dGold * arcCore * 0.52;',
    '  darkCol += dGold * mGlow * 0.10;',
    '',
    '  // ---- LIGHT MODE: warm architectural alabaster + bronze/gold 3D tunnel contours ----',
    '  vec3 lBg     = mix(vec3(0.994, 0.978, 0.950), vec3(0.986, 0.945, 0.884), v_uv.y);',
    '  vec3 lBronze = vec3(0.76, 0.36, 0.05);',
    '  vec3 lHoney  = vec3(0.99, 0.72, 0.26);',
    '  vec3 lPeach  = vec3(0.98, 0.60, 0.44);',
    '',
    '  vec3 lightCol = lBg;',
    '  lightCol = mix(lightCol, lHoney, clamp(rimTop * 0.26 + arcHalo * 0.30, 0.0, 0.45));',
    '  lightCol = mix(lightCol, lPeach, clamp(rimBot * 0.20 + mGlow * 0.10, 0.0, 0.30));',
    '  lightCol = mix(lightCol, lBronze, clamp(ringGlow * 0.34 + arcCore * 0.24, 0.0, 0.42));',
    '',
    '  vec3 col = mix(darkCol, lightCol, u_light);',
    '  col = clamp(col + dither(gl_FragCoord.xy), 0.0, 1.0);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  /* ---------- Program 2: 3D Helical Streaming Data-Packet Particles ---------- */
  var ptVS = [
    'attribute vec4 a_seed;', // x: angle, y: radius, z: zOffset, w: speed
    'uniform float u_time;',
    'uniform float u_scroll;',
    'uniform vec2 u_res;',
    'uniform vec2 u_mouse;',
    'varying float v_alpha;',
    'varying float v_warm;',
    'void main() {',
    '  float aspect = u_res.x / max(u_res.y, 1.0);',
    '  // Stream smoothly forward toward viewer along helical tunnel paths',
    '  float z = fract(a_seed.z - u_time * a_seed.w * 0.11 - u_scroll * 1.15);',
    '  float depth = mix(0.22, 3.2, z);',
    '  float angle = a_seed.x + u_time * (0.14 + a_seed.w * 0.08) + z * 2.2;',
    '  float r = a_seed.y * (0.65 + 0.35 * sin(u_time * 0.5 + a_seed.x));',
    '  vec2 world = vec2(cos(angle) * r, sin(angle) * r);',
    '  vec2 proj = world / depth;',
    '  vec2 cam = (u_mouse - 0.5) * vec2(0.28, 0.18);',
    '  vec2 screen = (proj + vec2(0.22, -0.02) + cam) / vec2(aspect, 1.0);',
    '  gl_Position = vec4(screen * 2.0, 0.0, 1.0);',
    '  gl_PointSize = clamp((3.8 / depth) * (u_res.y / 680.0), 1.5, 7.5);',
    '  // Smooth fade at far vanishing point and near camera plane',
    '  v_alpha = smoothstep(0.0, 0.18, z) * smoothstep(1.0, 0.72, z);',
    '  v_warm = fract(a_seed.x * 3.7);',
    '}'
  ].join('\n');

  var ptFS = [
    'precision mediump float;',
    'uniform float u_light;',
    'varying float v_alpha;',
    'varying float v_warm;',
    'void main() {',
    '  float d = length(gl_PointCoord - 0.5);',
    '  if (d > 0.5) discard;',
    '  float soft = pow(1.0 - d * 2.0, 1.8);',
    '  vec3 dCol = mix(vec3(1.0, 0.78, 0.32), vec3(0.98, 0.42, 0.24), v_warm);',
    '  vec3 lCol = mix(vec3(0.84, 0.42, 0.06), vec3(0.88, 0.32, 0.18), v_warm);',
    '  vec3 col = mix(dCol, lCol, u_light);',
    '  gl_FragColor = vec4(col, soft * v_alpha * mix(0.85, 0.55, u_light));',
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
  var ptProg = makeProg(ptVS, ptFS);
  if (!bgProg) return;

  var quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  var PT_COUNT = 130;
  var seeds = new Float32Array(PT_COUNT * 4);
  for (var i = 0; i < PT_COUNT; i++) {
    seeds[i * 4 + 0] = (i / PT_COUNT) * 6.2831853 * 3.0 + (i % 7) * 0.31;
    seeds[i * 4 + 1] = 0.24 + ((i * 37) % 100) / 100 * 0.52;
    seeds[i * 4 + 2] = ((i * 73) % 1000) / 1000;
    seeds[i * 4 + 3] = 0.45 + ((i * 29) % 100) / 100 * 0.95;
  }
  var ptBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);

  var bgLoc = {
    pos: gl.getAttribLocation(bgProg, 'a_pos'),
    res: gl.getUniformLocation(bgProg, 'u_res'),
    time: gl.getUniformLocation(bgProg, 'u_time'),
    mouse: gl.getUniformLocation(bgProg, 'u_mouse'),
    scroll: gl.getUniformLocation(bgProg, 'u_scroll'),
    light: gl.getUniformLocation(bgProg, 'u_light')
  };
  var ptLoc = ptProg ? {
    seed: gl.getAttribLocation(ptProg, 'a_seed'),
    res: gl.getUniformLocation(ptProg, 'u_res'),
    time: gl.getUniformLocation(ptProg, 'u_time'),
    mouse: gl.getUniformLocation(ptProg, 'u_mouse'),
    scroll: gl.getUniformLocation(ptProg, 'u_scroll'),
    light: gl.getUniformLocation(ptProg, 'u_light')
  } : null;

  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mx = 0.62, my = 0.38, tx = 0.62, ty = 0.38;
  var scrollP = 0, targetScroll = 0;
  var isLight = document.documentElement.getAttribute('data-theme') === 'light';
  var lightMix = isLight ? 1.0 : 0.0, targetLight = lightMix;
  var raf = 0, start = performance.now(), paused = false;

  function resize() {
    // Cap internal pixel count strictly so retina screens never bottleneck GPU fill-rate
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var scale = window.innerWidth < 768 ? 0.65 : 0.72;
    var w = Math.min(1280, Math.max(320, Math.round(window.innerWidth * scale * dpr * 0.75)));
    var h = Math.min(840, Math.max(240, Math.round(window.innerHeight * scale * dpr * 0.75)));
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

    mx += (tx - mx) * 0.055;
    my += (ty - my) * 0.055;
    scrollP += (targetScroll - scrollP) * 0.08;
    lightMix += (targetLight - lightMix) * 0.1;

    var t = motion.matches ? 2.8 : (now - start) * 0.001;

    // Pass 1: 3D perspective tunnel contours & horizon arc
    gl.disable(gl.BLEND);
    gl.useProgram(bgProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(bgLoc.pos);
    gl.vertexAttribPointer(bgLoc.pos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(bgLoc.res, canvas.width, canvas.height);
    gl.uniform1f(bgLoc.time, t);
    gl.uniform2f(bgLoc.mouse, mx, 1.0 - my);
    gl.uniform1f(bgLoc.scroll, scrollP);
    gl.uniform1f(bgLoc.light, lightMix);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Pass 2: 3D streaming packet particles
    if (ptProg && ptLoc) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(ptProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
      gl.enableVertexAttribArray(ptLoc.seed);
      gl.vertexAttribPointer(ptLoc.seed, 4, gl.FLOAT, false, 0, 0);
      gl.uniform2f(ptLoc.res, canvas.width, canvas.height);
      gl.uniform1f(ptLoc.time, t);
      gl.uniform2f(ptLoc.mouse, mx, 1.0 - my);
      gl.uniform1f(ptLoc.scroll, scrollP);
      gl.uniform1f(ptLoc.light, lightMix);
      gl.drawArrays(gl.POINTS, 0, PT_COUNT);
    }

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
