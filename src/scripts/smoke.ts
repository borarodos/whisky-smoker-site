/**
 * Cursor smoke: a low-resolution WebGL noise field that curls around recent pointer positions.
 * Ornament only. Loaded lazily, desktop + fine pointer only, paused while off screen.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const N = 16; // trail length

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uTrail[${N}]; // xy = position (0..1, y up), z = life (1 -> 0)

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  float dens = 0.0;
  vec2 swirl = vec2(0.0);
  for (int i = 0; i < ${N}; i++) {
    vec3 t = uTrail[i];
    if (t.z <= 0.0) continue;
    vec2 q = vec2(t.x * aspect, t.y + (1.0 - t.z) * 0.12); // smoke rises as it ages
    vec2 d = p - q;
    float spread = 0.012 + 0.05 * (1.0 - t.z);
    float w = exp(-dot(d, d) / spread) * t.z;
    dens += w;
    swirl += vec2(-d.y, d.x) * w * 6.0;
  }

  vec2 pp = p * 2.6 + swirl + vec2(0.0, -uTime * 0.04);
  float n = fbm(pp + 1.4 * fbm(pp * 0.8 + uTime * 0.025));

  float ambient = smoothstep(0.52, 0.95, n) * 0.18;
  float a = clamp(ambient + dens * smoothstep(0.25, 0.85, n) * 0.85, 0.0, 1.0);
  a *= smoothstep(0.0, 0.18, uv.y) * smoothstep(1.0, 0.82, uv.y); // fade top & bottom edges

  vec3 col = vec3(0.80, 0.76, 0.70); // warm smoke grey
  gl_FragColor = vec4(col * a, a);
}
`;

export function mountSmoke(host: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.className = 'smoke-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);

  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) {
    canvas.remove();
    return { start() {}, stop() {} };
  }

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    canvas.remove();
    return { start() {}, stop() {} };
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uTrail = gl.getUniformLocation(prog, 'uTrail');

  // Render at low resolution; CSS scales it up (softness is the point).
  const SCALE = 0.33;
  const resize = () => {
    const r = host.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * SCALE));
    canvas.height = Math.max(1, Math.round(r.height * SCALE));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  // Trail of pointer samples
  const LIFE = 2600;
  const trail: { x: number; y: number; t: number }[] = [];
  let last = 0;
  const onMove = (e: PointerEvent) => {
    const now = performance.now();
    if (now - last < 45) return;
    last = now;
    const r = host.getBoundingClientRect();
    trail.push({ x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height, t: now });
    if (trail.length > N) trail.shift();
  };
  host.addEventListener('pointermove', onMove, { passive: true });

  const data = new Float32Array(N * 3);
  let raf = 0;
  const t0 = performance.now();

  const frame = (now: number) => {
    data.fill(0);
    trail.forEach((p, i) => {
      const life = 1 - (now - p.t) / LIFE;
      data[i * 3] = p.x;
      data[i * 3 + 1] = p.y;
      data[i * 3 + 2] = Math.max(0, life);
    });
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (now - t0) / 1000);
    gl.uniform3fv(uTrail, data);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  };

  return {
    start() {
      if (raf) return;
      canvas.classList.add('is-on');
      raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}
