/* GPU-Native 120fps Interactive 3D Encrypted VPN Globe (WebGL, zero external deps).
   All geometry (4,800-point Fibonacci continents, 14 raised 3D great-circle VPN
   tunnel arcs, glowing comet heads, city beacons, and expanding radar ping rings)
   lives in static GPU VRAM buffers (gl.STATIC_DRAW). Every frame runs ZERO JS
   projection loops — just 4 tiny GPU draw calls at full 2x Retina sharpness with
   exact sub-pixel GPU interpolation for silky 120fps motion and zero scroll lag. */
(function () {
  'use strict';

  var canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  var gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: true,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false
  });
  if (!gl) {
    document.documentElement.classList.add('no-webgl');
    return;
  }

  /* ---------- Accurate world continent polygons (lon, lat in degrees) ---------- */
  var LAND = [
    [[-168,66],[-162,70],[-140,70],[-125,70],[-110,68],[-95,69],[-80,63],[-64,60],[-55,52],[-60,45],[-70,42],[-75,35],[-81,25],[-83,30],[-90,29],[-97,26],[-97,19],[-88,21],[-84,10],[-78,8],[-84,10],[-92,15],[-105,20],[-112,28],[-117,32],[-124,40],[-125,49],[-135,57],[-152,60],[-165,61]],
    [[-52,60],[-42,60],[-22,70],[-18,81],[-45,83],[-65,77],[-56,68]],
    [[-78,9],[-71,12],[-61,10],[-50,2],[-35,-6],[-38,-15],[-42,-23],[-52,-33],[-65,-42],[-68,-55],[-74,-52],[-72,-36],[-70,-18],[-81,-5],[-79,2]],
    [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[5,61],[14,68],[28,71],[42,67],[55,68],[60,56],[48,47],[40,44],[29,41],[24,37],[16,40],[12,44],[5,43],[-5,36]],
    [[-6,50],[2,51],[1,54],[-3,59],[-6,57]],
    [[-17,15],[-13,28],[-6,36],[10,37],[15,32],[25,32],[33,31],[40,18],[51,12],[44,2],[40,-10],[35,-24],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[-5,5],[-15,11]],
    [[44,-25],[47,-25],[50,-15],[48,-13],[44,-18]],
    [[35,36],[45,38],[54,40],[60,56],[68,70],[105,76],[140,73],[170,66],[162,56],[142,54],[135,44],[129,35],[122,31],[118,24],[109,20],[106,10],[101,13],[98,17],[92,22],[88,22],[80,10],[77,8],[72,20],[66,25],[56,26],[49,30],[58,22],[52,15],[43,13],[36,28]],
    [[99,13],[103,12],[104,2],[102,2],[99,8]],
    [[95,5],[99,3],[105,-5],[104,-6],[100,-2],[96,2]],
    [[105,-6],[115,-8],[115,-9],[106,-7]],
    [[109,1],[115,6],[119,5],[117,-3],[111,-3]],
    [[119,1],[125,1],[122,-5],[119,-5]],
    [[132,-2],[141,-3],[148,-9],[141,-9],[135,-5]],
    [[120,18],[123,14],[126,7],[122,7],[120,14]],
    [[130,32],[136,34],[141,38],[145,44],[140,42],[135,36]],
    [[114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[146,-18],[153,-27],[150,-37],[140,-38],[131,-32],[122,-34],[115,-34],[113,-26]],
    [[167,-46],[174,-41],[178,-37],[173,-35],[170,-43]]
  ];

  function pointInPoly(lon, lat, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }
  function isLand(lon, lat) {
    for (var i = 0; i < LAND.length; i++) if (pointInPoly(lon, lat, LAND[i])) return true;
    return false;
  }
  function latLonToVec(latDeg, lonDeg) {
    var lat = latDeg * Math.PI / 180, lon = lonDeg * Math.PI / 180, cl = Math.cos(lat);
    return [cl * Math.sin(lon), Math.sin(lat), cl * Math.cos(lon)];
  }

  /* ---------- Build static GPU geometry ONCE at startup ---------- */
  // 1. Land dots (Fibonacci sphere)
  var landArr = [];
  var N = 4800, golden = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2;
    var r = Math.sqrt(Math.max(0, 1 - y * y));
    var th = golden * i;
    var x = Math.cos(th) * r, z = Math.sin(th) * r;
    if (isLand(Math.atan2(x, z) * 180 / Math.PI, Math.asin(y) * 180 / Math.PI)) {
      landArr.push(x, y, z);
    }
  }
  var landCount = landArr.length / 3;

  // 2. VPN Hub cities & 14 Great-Circle Encrypted Tunnel Arcs
  var HUBS = [
    { lat: -6.2,  lon: 106.8, hero: 1 }, // Jakarta
    { lat:  1.35, lon: 103.8, hero: 1 }, // Singapore
    { lat: 35.68, lon: 139.7, hero: 0 }, // Tokyo
    { lat:-33.86, lon: 151.2, hero: 0 }, // Sydney
    { lat: 19.07, lon:  72.8, hero: 0 }, // Mumbai
    { lat: 50.11, lon:   8.6, hero: 0 }, // Frankfurt
    { lat: 51.50, lon:  -0.1, hero: 0 }, // London
    { lat: 40.71, lon: -74.0, hero: 0 }, // New York
    { lat: 37.77, lon:-122.4, hero: 0 }, // San Francisco
    { lat:-23.55, lon: -46.6, hero: 0 }, // Sao Paulo
    { lat: 22.31, lon: 114.1, hero: 0 }  // Hong Kong
  ].map(function (h) { h.v = latLonToVec(h.lat, h.lon); return h; });

  var ROUTES = [
    [0, 1], [1, 2], [0, 3], [1, 4], [4, 5], [5, 6],
    [6, 7], [7, 8], [8, 2], [2, 10], [10, 0], [7, 9], [1, 5], [0, 2]
  ];

  // Pack all 14 arcs as line segments (gl.LINES) with per-vertex u, phase, speed, coral
  var ARC_STEPS = 72;
  var arcVerts = []; // [x, y, z, u, phase, speed, coral]
  var cometData = []; // 14 arcs for computing exact GPU comet heads & ping rings
  ROUTES.forEach(function (pair, idx) {
    var a = HUBS[pair[0]].v, b = HUBS[pair[1]].v;
    var dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    var omega = Math.acos(dot), sinO = Math.sin(omega) || 1;
    var lift = 0.14 + (omega / Math.PI) * 0.28;
    var phase = idx / ROUTES.length;
    var speed = 0.16 + (idx % 4) * 0.032;
    var coral = (idx % 3 === 0) ? 1.0 : 0.0;
    cometData.push({ a: a, b: b, omega: omega, sinO: sinO, lift: lift, phase: phase, speed: speed, coral: coral });

    var prev = null;
    for (var s = 0; s <= ARC_STEPS; s++) {
      var u = s / ARC_STEPS;
      var wa = Math.sin((1 - u) * omega) / sinO;
      var wb = Math.sin(u * omega) / sinO;
      var alt = 1 + Math.sin(u * Math.PI) * lift;
      var cur = [(a[0] * wa + b[0] * wb) * alt, (a[1] * wa + b[1] * wb) * alt, (a[2] * wa + b[2] * wb) * alt, u];
      if (prev) {
        arcVerts.push(prev[0], prev[1], prev[2], prev[3], phase, speed, coral);
        arcVerts.push(cur[0], cur[1], cur[2], cur[3], phase, speed, coral);
      }
      prev = cur;
    }
  });
  var arcVertCount = arcVerts.length / 7;

  // Orbital equator ring (64 segments)
  var ringVerts = [];
  for (var g = 0; g < 96; g++) {
    var a0 = (g / 96) * Math.PI * 2, a1 = ((g + 1) / 96) * Math.PI * 2;
    ringVerts.push(Math.cos(a0) * 1.15, 0, Math.sin(a0) * 1.15, 0, 0, 0, 2.0);
    ringVerts.push(Math.cos(a1) * 1.15, 0, Math.sin(a1) * 1.15, 0, 0, 0, 2.0);
  }
  var allLineVerts = new Float32Array(arcVerts.concat(ringVerts));
  var allLineCount = allLineVerts.length / 7;

  /* ---------- GLSL Shaders (100% GPU, full Retina anti-aliasing) ---------- */
  // Shader 1: Backdrop + sculpted 3D Globe body + Fresnel atmosphere halo
  var bgVS = 'attribute vec2 a_p; varying vec2 v_uv; void main(){ v_uv = a_p*0.5+0.5; gl_Position = vec4(a_p,0.0,1.0); }';
  var bgFS = [
    'precision highp float;',
    'varying vec2 v_uv;',
    'uniform vec2 u_res;',
    'uniform vec2 u_center;',
    'uniform float u_radius;',
    'uniform float u_light;',
    'float dither(vec2 p){ return (fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453)-0.5)/255.0; }',
    'void main() {',
    '  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);',
    '  vec2 d = (px - u_center) / u_radius;',
    '  float r = length(d);',
    '  float aa = 1.5 / u_radius;',
    '',
    '  // Studio backdrop radial gradient (sleek carbon-obsidian in dark, warm ivory in light)',
    '  float bgR = length((px - vec2(u_res.x*0.64, u_res.y*0.44)) / max(u_res.x, u_res.y));',
    '  vec3 dBg = mix(vec3(0.082, 0.068, 0.062), vec3(0.032, 0.032, 0.038), smoothstep(0.0, 0.85, bgR));',
    '  vec3 lBg = mix(vec3(1.000, 0.976, 0.935), vec3(0.982, 0.955, 0.912), smoothstep(0.0, 0.85, bgR));',
    '  vec3 bg = mix(dBg, lBg, u_light);',
    '',
    '  // Soft outer golden atmospheric halo around the globe',
    '  float outerHalo = exp(-max(0.0, r - 0.82) * 3.1) * smoothstep(1.65, 0.95, r);',
    '  bg += mix(vec3(0.98, 0.56, 0.08) * 0.20, vec3(0.98, 0.68, 0.20) * 0.14, u_light) * outerHalo;',
    '',
    '  // Sculpted 3D sphere shading inside r <= 1.0',
    '  float mask = smoothstep(1.0 + aa, 1.0 - aa, r);',
    '  float lightOff = length(d - vec2(-0.30, -0.28));',
    '  vec3 dSph = mix(vec3(0.115, 0.098, 0.092), vec3(0.048, 0.048, 0.056), smoothstep(0.08, 0.95, lightOff));',
    '  dSph += vec3(0.98, 0.56, 0.10) * pow(clamp(r, 0.0, 1.0), 4.2) * 0.26;',
    '  vec3 lSph = mix(vec3(1.00, 0.992, 0.975), vec3(0.985, 0.935, 0.855), smoothstep(0.08, 0.98, lightOff));',
    '  lSph = mix(lSph, vec3(0.96, 0.78, 0.52), pow(clamp(r, 0.0, 1.0), 3.6) * 0.28);',
    '  vec3 col = mix(bg, mix(dSph, lSph, u_light), mask);',
    '',
    '  // Razor-sharp Fresnel limb ring at r == 1.0',
    '  float rim = exp(-abs(r - 1.0) * (u_radius * 0.55));',
    '  col += mix(vec3(1.0, 0.72, 0.22) * 0.38, vec3(0.92, 0.56, 0.12) * 0.22, u_light) * rim;',
    '',
    '  gl_FragColor = vec4(clamp(col + dither(gl_FragCoord.xy), 0.0, 1.0), 1.0);',
    '}'
  ].join('\n');

  // Shader 2: 3D Anti-Aliased Continent Dots (ONE single gl.POINTS call for all dots!)
  var dotVS = [
    'attribute vec3 a_pos;',
    'uniform vec2 u_res;',
    'uniform vec2 u_center;',
    'uniform float u_radius;',
    'uniform float u_dpr;',
    'uniform vec2 u_rotY;', // cosY, sinY
    'uniform vec2 u_rotX;', // cosX, sinX
    'varying float v_z;',
    'void main() {',
    '  float x1 = a_pos.x * u_rotY.x + a_pos.z * u_rotY.y;',
    '  float z1 = -a_pos.x * u_rotY.y + a_pos.z * u_rotY.x;',
    '  float y2 = a_pos.y * u_rotX.x - z1 * u_rotX.y;',
    '  float z2 = a_pos.y * u_rotX.y + z1 * u_rotX.x;',
    '  v_z = z2;',
    '  vec2 px = vec2(u_center.x + x1 * u_radius, u_center.y - y2 * u_radius);',
    '  vec2 ndc = vec2((px.x / u_res.x) * 2.0 - 1.0, 1.0 - (px.y / u_res.y) * 2.0);',
    '  gl_Position = vec4(ndc, 0.0, 1.0);',
    '  float sz = z2 < 0.0 ? 2.1 : (2.4 + z2 * 2.1);',
    '  gl_PointSize = sz * u_dpr;',
    '}'
  ].join('\n');

  var dotFS = [
    'precision mediump float;',
    'uniform float u_light;',
    'varying float v_z;',
    'void main() {',
    '  float d = length(gl_PointCoord - 0.5);',
    '  if (d > 0.5) discard;',
    '  float aa = smoothstep(0.5, 0.28, d);',
    '  float front = smoothstep(-0.08, 0.85, v_z);',
    '  float dAlpha = v_z < 0.0 ? 0.10 : mix(0.28, 0.94, front);',
    '  float lAlpha = v_z < 0.0 ? 0.07 : mix(0.18, 0.54, front);',
    '  vec3 dCol = mix(vec3(0.96, 0.62, 0.16), vec3(1.00, 0.91, 0.72), front);',
    '  vec3 lCol = mix(vec3(0.88, 0.54, 0.18), vec3(0.76, 0.40, 0.08), front);',
    '  gl_FragColor = vec4(mix(dCol, lCol, u_light), aa * mix(dAlpha, lAlpha, u_light));',
    '}'
  ].join('\n');

  // Shader 3: 3D Great-Circle Tunnel Arcs with EXACT GPU Sub-Pixel Moving Trails!
  var arcVS = [
    'attribute vec3 a_pos;',
    'attribute vec4 a_meta;', // x: u, y: phase, z: speed, w: type (0=gold, 1=coral, 2=equator)
    'uniform vec2 u_res;',
    'uniform vec2 u_center;',
    'uniform float u_radius;',
    'uniform vec2 u_rotY;',
    'uniform vec2 u_rotX;',
    'varying float v_z;',
    'varying vec4 v_meta;',
    'void main() {',
    '  float x1 = a_pos.x * u_rotY.x + a_pos.z * u_rotY.y;',
    '  float z1 = -a_pos.x * u_rotY.y + a_pos.z * u_rotY.x;',
    '  float y2 = a_pos.y * u_rotX.x - z1 * u_rotX.y;',
    '  float z2 = a_pos.y * u_rotX.y + z1 * u_rotX.x;',
    '  v_z = z2;',
    '  v_meta = a_meta;',
    '  vec2 px = vec2(u_center.x + x1 * u_radius, u_center.y - y2 * u_radius);',
    '  vec2 ndc = vec2((px.x / u_res.x) * 2.0 - 1.0, 1.0 - (px.y / u_res.y) * 2.0);',
    '  gl_Position = vec4(ndc, 0.0, 1.0);',
    '}'
  ].join('\n');

  var arcFS = [
    'precision highp float;',
    'uniform float u_time;',
    'uniform float u_light;',
    'varying float v_z;',
    'varying vec4 v_meta;',
    'void main() {',
    '  if (v_meta.w > 1.5) {',
    '    // Subtle orbital equator ring',
    '    float eqA = mix(0.05, 0.14, smoothstep(-0.4, 0.8, v_z));',
    '    vec3 eqC = mix(vec3(0.99, 0.75, 0.24), vec3(0.75, 0.36, 0.06), u_light);',
    '    gl_FragColor = vec4(eqC, eqA);',
    '    return;',
    '  }',
    '  float vis = smoothstep(-0.22, 0.10, v_z);',
    '  if (vis <= 0.001) discard;',
    '',
    '  float u = v_meta.x;',
    '  float prog = mod(u_time * v_meta.z + v_meta.y, 1.38);',
    '  // Exact sub-pixel smooth glowing trail along the 3D tunnel arc (ZERO stepping!)',
    '  float trailLen = 0.38;',
    '  float behind = prog - u;',
    '  float active = step(0.0, behind) * (1.0 - smoothstep(0.0, trailLen, behind)) * step(u, 1.0);',
    '  active *= smoothstep(1.36, 1.0, prog);',
    '  float headHot = exp(-abs(behind) * 24.0) * step(prog, 1.0);',
    '',
    '  vec3 dGold  = mix(vec3(0.98, 0.60, 0.08), vec3(1.00, 0.94, 0.76), headHot);',
    '  vec3 dCoral = mix(vec3(0.95, 0.38, 0.24), vec3(1.00, 0.88, 0.72), headHot);',
    '  vec3 lGold  = mix(vec3(0.84, 0.44, 0.04), vec3(0.58, 0.24, 0.02), headHot);',
    '  vec3 lCoral = mix(vec3(0.86, 0.28, 0.14), vec3(0.62, 0.16, 0.06), headHot);',
    '',
    '  vec3 dCol = mix(dGold, dCoral, v_meta.w);',
    '  vec3 lCol = mix(lGold, lCoral, v_meta.w);',
    '  float baseRoute = mix(0.20, 0.24, u_light);',
    '  float alpha = (baseRoute + active * 0.96) * vis;',
    '  gl_FragColor = vec4(mix(dCol, lCol, u_light), clamp(alpha, 0.0, 1.0));',
    '}'
  ].join('\n');

  // Shader 4: Glowing Comet Heads, City Beacons & Smooth Expanding Radar Rings
  var fxVS = [
    'attribute vec4 a_pos;', // x, y, z (3D), w = pointSize in CSS px
    'attribute vec3 a_fx;',  // x = kind (0=hub, 1=comet, 2=ring), y = alpha/progress, z = coral
    'uniform vec2 u_res;',
    'uniform vec2 u_center;',
    'uniform float u_radius;',
    'uniform float u_dpr;',
    'uniform vec2 u_rotY;',
    'uniform vec2 u_rotX;',
    'varying vec3 v_fx;',
    'varying float v_z;',
    'void main() {',
    '  float x1 = a_pos.x * u_rotY.x + a_pos.z * u_rotY.y;',
    '  float z1 = -a_pos.x * u_rotY.y + a_pos.z * u_rotY.x;',
    '  float y2 = a_pos.y * u_rotX.x - z1 * u_rotX.y;',
    '  float z2 = a_pos.y * u_rotX.y + z1 * u_rotX.x;',
    '  v_z = z2;',
    '  v_fx = a_fx;',
    '  vec2 px = vec2(u_center.x + x1 * u_radius, u_center.y - y2 * u_radius);',
    '  vec2 ndc = vec2((px.x / u_res.x) * 2.0 - 1.0, 1.0 - (px.y / u_res.y) * 2.0);',
    '  gl_Position = vec4(ndc, 0.0, 1.0);',
    '  gl_PointSize = a_pos.w * u_dpr;',
    '}'
  ].join('\n');

  var fxFS = [
    'precision mediump float;',
    'uniform float u_light;',
    'varying vec3 v_fx;',
    'varying float v_z;',
    'void main() {',
    '  if (v_z < -0.02) discard;',
    '  float d = length(gl_PointCoord - 0.5) * 2.0;',
    '  if (d > 1.0) discard;',
    '  vec3 dCol = mix(vec3(1.0, 0.84, 0.42), vec3(1.0, 0.48, 0.30), v_fx.z);',
    '  vec3 lCol = mix(vec3(0.84, 0.42, 0.04), vec3(0.86, 0.28, 0.14), v_fx.z);',
    '  vec3 col = mix(dCol, lCol, u_light);',
    '  float a = 0.0;',
    '  if (v_fx.x > 1.5) {',
    '    // Smooth expanding radar ping ring',
    '    float ring = exp(-abs(d - 0.78) * 14.0);',
    '    a = ring * v_fx.y;',
    '  } else {',
    '    // Soft glowing hub or comet core',
    '    float core = smoothstep(0.42, 0.12, d);',
    '    float halo = pow(1.0 - d, 2.4) * 0.65;',
    '    col = mix(col, mix(vec3(1.0, 0.98, 0.90), vec3(0.45, 0.18, 0.02), u_light), core * 0.6);',
    '    a = (core + halo) * v_fx.y;',
    '  }',
    '  gl_FragColor = vec4(col, clamp(a * smoothstep(-0.02, 0.14, v_z), 0.0, 1.0));',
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

  var bgP = makeProg(bgVS, bgFS);
  var dotP = makeProg(dotVS, dotFS);
  var arcP = makeProg(arcVS, arcFS);
  var fxP = makeProg(fxVS, fxFS);
  if (!bgP || !dotP || !arcP || !fxP) return;

  // Upload static GPU buffers ONCE
  var quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  var landBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, landBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(landArr), gl.STATIC_DRAW);

  var lineBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf);
  gl.bufferData(gl.ARRAY_BUFFER, allLineVerts, gl.STATIC_DRAW);

  // Tiny dynamic buffer for max 39 FX points (11 hubs + 14 comets + 14 rings)
  var MAX_FX = HUBS.length + cometData.length * 2;
  var fxArr = new Float32Array(MAX_FX * 7);
  var fxBuf = gl.createBuffer();

  // Cache all uniform/attribute locations once
  var bgL = { p: gl.getAttribLocation(bgP, 'a_p'), res: gl.getUniformLocation(bgP, 'u_res'), c: gl.getUniformLocation(bgP, 'u_center'), r: gl.getUniformLocation(bgP, 'u_radius'), l: gl.getUniformLocation(bgP, 'u_light') };
  var dotL = { p: gl.getAttribLocation(dotP, 'a_pos'), res: gl.getUniformLocation(dotP, 'u_res'), c: gl.getUniformLocation(dotP, 'u_center'), r: gl.getUniformLocation(dotP, 'u_radius'), dpr: gl.getUniformLocation(dotP, 'u_dpr'), ry: gl.getUniformLocation(dotP, 'u_rotY'), rx: gl.getUniformLocation(dotP, 'u_rotX'), l: gl.getUniformLocation(dotP, 'u_light') };
  var arcL = { p: gl.getAttribLocation(arcP, 'a_pos'), m: gl.getAttribLocation(arcP, 'a_meta'), res: gl.getUniformLocation(arcP, 'u_res'), c: gl.getUniformLocation(arcP, 'u_center'), r: gl.getUniformLocation(arcP, 'u_radius'), ry: gl.getUniformLocation(arcP, 'u_rotY'), rx: gl.getUniformLocation(arcP, 'u_rotX'), t: gl.getUniformLocation(arcP, 'u_time'), l: gl.getUniformLocation(arcP, 'u_light') };
  var fxL = { p: gl.getAttribLocation(fxP, 'a_pos'), fx: gl.getAttribLocation(fxP, 'a_fx'), res: gl.getUniformLocation(fxP, 'u_res'), c: gl.getUniformLocation(fxP, 'u_center'), r: gl.getUniformLocation(fxP, 'u_radius'), dpr: gl.getUniformLocation(fxP, 'u_dpr'), ry: gl.getUniformLocation(fxP, 'u_rotY'), rx: gl.getUniformLocation(fxP, 'u_rotX'), l: gl.getUniformLocation(fxP, 'u_light') };

  /* ---------- Runtime state ---------- */
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var w = 0, h = 0, dpr = 1, docMax = 1;
  var mx = 0.55, my = 0.45, tx = 0.55, ty = 0.45;
  var scrollP = 0, targetScroll = 0;
  var isLight = document.documentElement.getAttribute('data-theme') === 'light';
  var lightMix = isLight ? 1.0 : 0.0, targetLight = lightMix;
  var raf = 0, simTime = 0, lastFrame = 0, paused = false;

  function resize(force) {
    var nw = Math.max(320, window.innerWidth);
    var nh = Math.max(320, window.innerHeight);
    var ndpr = Math.min(window.devicePixelRatio || 1, 2);
    // Ignore mobile browser URL-bar hide/show height jitter during scroll so WebGL never clears & blinks
    if (!force && nw === w && ndpr === dpr && Math.abs(nh - h) < 160) return;
    w = nw;
    h = nh;
    dpr = ndpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    // Render synchronously immediately after buffer resize so no cleared blank frame ever flashes
    render(performance.now());
  }

  function updateScroll() {
    targetScroll = Math.min(1, Math.max(0, window.scrollY / docMax));
  }

  function buildFX(t) {
    var n = 0;
    for (var i = 0; i < HUBS.length; i++) {
      var hb = HUBS[i], v = hb.v;
      var pulse = 0.80 + 0.20 * Math.sin(t * 2.6 + i);
      fxArr[n * 7 + 0] = v[0]; fxArr[n * 7 + 1] = v[1]; fxArr[n * 7 + 2] = v[2];
      fxArr[n * 7 + 3] = (hb.hero ? 15 : 10) * pulse;
      fxArr[n * 7 + 4] = 0; fxArr[n * 7 + 5] = 0.92; fxArr[n * 7 + 6] = 0;
      n++;
    }
    for (var c = 0; c < cometData.length; c++) {
      var cm = cometData[c];
      var prog = (t * cm.speed + cm.phase) % 1.38;
      if (prog < 1.0) {
        // Exact analytical spherical interpolation (SLERP) for comet head -> INFINITE smoothness!
        var wa = Math.sin((1 - prog) * cm.omega) / cm.sinO;
        var wb = Math.sin(prog * cm.omega) / cm.sinO;
        var alt = 1 + Math.sin(prog * Math.PI) * cm.lift;
        fxArr[n * 7 + 0] = (cm.a[0] * wa + cm.b[0] * wb) * alt;
        fxArr[n * 7 + 1] = (cm.a[1] * wa + cm.b[1] * wb) * alt;
        fxArr[n * 7 + 2] = (cm.a[2] * wa + cm.b[2] * wb) * alt;
        fxArr[n * 7 + 3] = 17;
        fxArr[n * 7 + 4] = 1; fxArr[n * 7 + 5] = 1.0; fxArr[n * 7 + 6] = cm.coral;
        n++;
      } else if (prog < 1.36) {
        // Smooth expanding radar ping ring at destination city
        var rt = (prog - 1.0) / 0.36;
        var ease = 1 - Math.pow(1 - rt, 2.2);
        fxArr[n * 7 + 0] = cm.b[0]; fxArr[n * 7 + 1] = cm.b[1]; fxArr[n * 7 + 2] = cm.b[2];
        fxArr[n * 7 + 3] = 8 + ease * 36;
        fxArr[n * 7 + 4] = 2; fxArr[n * 7 + 5] = (1 - rt) * 0.85; fxArr[n * 7 + 6] = cm.coral;
        n++;
      }
    }
    return n;
  }

  function render(now) {
    raf = 0;
    if (paused) return;

    if (!lastFrame) lastFrame = now;
    var dt = Math.min(0.05, Math.max(0, (now - lastFrame) * 0.001));
    lastFrame = now;
    if (!motion.matches) simTime += dt;

    var k = Math.min(1, dt * 6.5);
    mx += (tx - mx) * k;
    my += (ty - my) * k;
    scrollP += (targetScroll - scrollP) * Math.min(1, dt * 9.0);
    lightMix += (targetLight - lightMix) * Math.min(1, dt * 10.0);

    var mobile = w < 860;
    // Frame the globe cleanly on the right side on desktop so left editorial text stays unobstructed
    var cx = (mobile ? w * 0.50 : w * (0.76 - Math.sin(scrollP * Math.PI) * 0.06)) * dpr;
    var cy = (mobile ? h * 0.68 : h * (0.50 + Math.sin(scrollP * Math.PI * 2) * 0.04)) * dpr;
    var R = (mobile ? Math.min(w, h) * 0.44 : Math.min(w * 0.30, h * 0.47)) * dpr;

    var rotY = -1.92 - simTime * 0.11 - scrollP * 2.1 - (mx - 0.5) * 0.58;
    var rotX = 0.22 + (my - 0.5) * 0.42 + Math.sin(simTime * 0.22) * 0.035;
    var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    var cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    // Draw 1: Studio backdrop + sculpted 3D sphere + Fresnel atmosphere
    gl.disable(gl.BLEND);
    gl.useProgram(bgP);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(bgL.p);
    gl.vertexAttribPointer(bgL.p, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(bgL.res, canvas.width, canvas.height);
    gl.uniform2f(bgL.c, cx, cy);
    gl.uniform1f(bgL.r, R);
    gl.uniform1f(bgL.l, lightMix);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // Draw 2: All continent dots in ONE GPU call
    gl.useProgram(dotP);
    gl.bindBuffer(gl.ARRAY_BUFFER, landBuf);
    gl.enableVertexAttribArray(dotL.p);
    gl.vertexAttribPointer(dotL.p, 3, gl.FLOAT, false, 0, 0);
    gl.uniform2f(dotL.res, canvas.width, canvas.height);
    gl.uniform2f(dotL.c, cx, cy);
    gl.uniform1f(dotL.r, R);
    gl.uniform1f(dotL.dpr, dpr);
    gl.uniform2f(dotL.ry, cosY, sinY);
    gl.uniform2f(dotL.rx, cosX, sinX);
    gl.uniform1f(dotL.l, lightMix);
    gl.drawArrays(gl.POINTS, 0, landCount);

    // Draw 3: All 14 smooth GPU-interpolated 3D encrypted tunnel arcs + equator ring
    gl.useProgram(arcP);
    gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf);
    gl.enableVertexAttribArray(arcL.p);
    gl.enableVertexAttribArray(arcL.m);
    gl.vertexAttribPointer(arcL.p, 3, gl.FLOAT, false, 28, 0);
    gl.vertexAttribPointer(arcL.m, 4, gl.FLOAT, false, 28, 12);
    gl.uniform2f(arcL.res, canvas.width, canvas.height);
    gl.uniform2f(arcL.c, cx, cy);
    gl.uniform1f(arcL.r, R);
    gl.uniform2f(arcL.ry, cosY, sinY);
    gl.uniform2f(arcL.rx, cosX, sinX);
    gl.uniform1f(arcL.t, simTime);
    gl.uniform1f(arcL.l, lightMix);
    gl.drawArrays(gl.LINES, 0, allLineCount);
    gl.disableVertexAttribArray(arcL.m);

    // Draw 4: Hub beacons, exact SLERP comet heads, and expanding radar ping rings
    var fxCount = buildFX(simTime);
    gl.useProgram(fxP);
    gl.bindBuffer(gl.ARRAY_BUFFER, fxBuf);
    gl.bufferData(gl.ARRAY_BUFFER, fxArr.subarray(0, fxCount * 7), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(fxL.p);
    gl.enableVertexAttribArray(fxL.fx);
    gl.vertexAttribPointer(fxL.p, 4, gl.FLOAT, false, 28, 0);
    gl.vertexAttribPointer(fxL.fx, 3, gl.FLOAT, false, 28, 16);
    gl.uniform2f(fxL.res, canvas.width, canvas.height);
    gl.uniform2f(fxL.c, cx, cy);
    gl.uniform1f(fxL.r, R);
    gl.uniform1f(fxL.dpr, dpr);
    gl.uniform2f(fxL.ry, cosY, sinY);
    gl.uniform2f(fxL.rx, cosX, sinX);
    gl.uniform1f(fxL.l, lightMix);
    gl.drawArrays(gl.POINTS, 0, fxCount);
    gl.disableVertexAttribArray(fxL.fx);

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
  window.addEventListener('resize', function () { resize(false); kick(); }, { passive: true });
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

  resize(true);
  updateScroll();
  kick();
})();
