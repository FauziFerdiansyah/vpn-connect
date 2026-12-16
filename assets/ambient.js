/* Real-time GPU ambient gradient shader (WebGL1/2, zero external dependencies).
   Domain-warped warm amber / copper / deep espresso silk light field that drifts
   organically and responds subtly to pointer and scroll. Renders at reduced
   internal resolution with smooth upscaling so it stays locked at 60fps without
   heating laptops or phones. Honors prefers-reduced-motion and pauses when hidden. */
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
    '  float amp = 0.5;',
    '  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);',
    '  for (int i = 0; i < 4; i++) {',
    '    v += amp * noise(p);',
    '    p = rot * p * 1.92 + vec2(1.7, 9.2);',
    '    amp *= 0.5;',
    '  }',
    '  return v;',
    '}',
    '',
    'void main() {',
    '  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);',
    '  vec2 uv = (v_uv - 0.5) * aspect;',
    '  float t = u_time * 0.14;',
    '',
    '  // gentle scroll and cursor drift',
    '  vec2 drift = vec2(0.0, -u_scroll * 0.28) + (u_mouse - 0.5) * 0.16;',
    '  vec2 p = uv * 1.35 + drift;',
    '',
    '  // two-stage domain warp for silky aurora ribbons',
    '  vec2 q = vec2(',
    '    fbm(p + vec2(0.0, 0.0) + t * 0.35),',
    '    fbm(p + vec2(5.2, 1.3) - t * 0.28)',
    '  );',
    '  vec2 r = vec2(',
    '    fbm(p + 2.4 * q + vec2(1.7, 9.2) + t * 0.22),',
    '    fbm(p + 2.4 * q + vec2(8.3, 2.8) - t * 0.19)',
    '  );',
    '  float f = fbm(p + 2.1 * r);',
    '',
    '  // warm obsidian -> burnt umber -> amber -> sunlit honey palette',
    '  vec3 cObsidian = vec3(0.043, 0.025, 0.015);',
    '  vec3 cUmber    = vec3(0.145, 0.068, 0.024);',
    '  vec3 cCopper   = vec3(0.420, 0.165, 0.038);',
    '  vec3 cAmber    = vec3(0.945, 0.580, 0.065);',
    '  vec3 cCoral    = vec3(0.840, 0.295, 0.210);',
    '',
    '  vec3 col = mix(cObsidian, cUmber, smoothstep(0.18, 0.62, f));',
    '  col = mix(col, cCopper, smoothstep(0.48, 0.85, q.x * 0.65 + f * 0.5) * 0.72);',
    '',
    '  // flowing luminous crests',
    '  float crest = smoothstep(0.58, 0.94, r.y * 0.55 + f * 0.55);',
    '  col += cAmber * crest * 0.26;',
    '  float ember = smoothstep(0.64, 0.96, q.y * r.x);',
    '  col += cCoral * ember * 0.18;',
    '',
    '  // subtle interactive pointer radiance',
    '  vec2 mPos = (u_mouse - 0.5) * aspect;',
    '  float mDist = length(uv - mPos);',
    '  col += vec3(0.98, 0.66, 0.16) * exp(-mDist * 2.6) * 0.12;',
    '',
    '  // soft vignette so text contrast stays crisp across the page',
    '  float vig = 1.0 - smoothstep(0.35, 1.38, length(uv * vec2(0.85, 1.05)));',
    '  col *= mix(0.58, 1.0, vig);',
    '',
    '  // ultra-fine dither to eliminate 8-bit gradient banding',
    '  float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.014;',
    '  col = max(col + grain, 0.0);',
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

  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mx = 0.62, my = 0.36, tx = 0.62, ty = 0.36;
  var scrollP = 0, targetScroll = 0;
  var raf = 0, start = performance.now(), paused = false;

  function resize() {
    // Low-res internal buffer upscaled smoothly by GPU -> zero lag everywhere
    var scale = window.innerWidth < 768 ? 0.38 : 0.48;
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

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, motion.matches ? 4.2 : (now - start) * 0.001);
    gl.uniform2f(uMouse, mx, 1.0 - my);
    gl.uniform1f(uScroll, scrollP);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!motion.matches) raf = requestAnimationFrame(render);
  }

  function kick() {
    if (!raf && !paused) raf = requestAnimationFrame(render);
  }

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
