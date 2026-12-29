// Neural orb for the hero: an oval of glowing nodes and links that breathes
// and turns, with light pulses travelling along the links. Colors run from
// the logo's cyan through periwinkle to magenta. One still frame under
// Reduce Motion; pauses when the hero is off screen or the tab is hidden;
// fewer nodes on small screens.

type RGB = [number, number, number];
type Node = { x: number; y: number; z: number; s: number; nb: number[] };
type Pulse = { a: number; b: number; p: number; v: number };

const STOPS: RGB[] = [
  [0, 205, 255],
  [153, 140, 253],
  [215, 96, 251],
];
const BUCKETS = 12;

const mix = (t: number): RGB => {
  const u = Math.min(1, Math.max(0, t)) * (STOPS.length - 1);
  const i = Math.min(STOPS.length - 2, Math.floor(u));
  const f = u - i;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  return [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * f)) as RGB;
};

// A soft round glow in one color, drawn once and reused as a stamp.
const sprite = (c: RGB): HTMLCanvasElement => {
  const s = document.createElement('canvas');
  s.width = s.height = 64;
  const g = s.getContext('2d')!;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, `rgba(255,255,255,1)`);
  r.addColorStop(0.12, `rgba(${c[0]},${c[1]},${c[2]},0.95)`);
  r.addColorStop(0.35, `rgba(${c[0]},${c[1]},${c[2]},0.28)`);
  r.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return s;
};

const build = (n: number): Node[] => {
  const pts: Node[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    pts.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, s: Math.random() * Math.PI * 2, nb: [] });
  }
  for (let i = 0; i < n; i++) {
    const d: [number, number][] = [];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const dz = pts[i].z - pts[j].z;
      d.push([dx * dx + dy * dy + dz * dz, j]);
    }
    d.sort((p, q) => p[0] - q[0]);
    for (let k = 0; k < 3; k++) {
      const j = d[k][1];
      if (!pts[i].nb.includes(j)) pts[i].nb.push(j);
      if (!pts[j].nb.includes(i)) pts[j].nb.push(i);
    }
  }
  return pts;
};

export function startOrb(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sprites = Array.from({ length: BUCKETS }, (_, i) => sprite(mix(i / (BUCKETS - 1))));
  const white = sprite([235, 245, 255]);
  let nodes: Node[] = [];
  let pulses: Pulse[] = [];
  let small: boolean | null = null;
  let raf = 0;
  let visible = true;
  let last = 0;
  let start = performance.now();
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;

  const newPulse = (from?: number, prev?: number): Pulse => {
    const a = from ?? Math.floor(Math.random() * nodes.length);
    const opts = nodes[a].nb.filter((j) => j !== prev);
    const b = opts[Math.floor(Math.random() * opts.length)] ?? nodes[a].nb[0];
    return { a, b, p: 0, v: 0.5 + Math.random() * 0.6 };
  };

  const draw = (t: number, dt: number) => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const isSmall = w < 720;
    if (isSmall !== small) {
      small = isSmall;
      nodes = build(small ? 90 : 160);
      pulses = Array.from({ length: small ? 6 : 12 }, () => newPulse());
    }
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    const cx = small ? w * 0.62 : w * 0.74;
    const cy = small ? h * 0.8 : h * 0.47;
    const R = small ? Math.min(w * 0.42, h * 0.2) : Math.min(h * 0.3, w * 0.2);

    px += (tx - px) * Math.min(1, dt * 2.5);
    py += (ty - py) * Math.min(1, dt * 2.5);
    const ry = t * 0.12 + px * 0.5;
    const rx = 0.32 + Math.sin(t * 0.2) * 0.06 + py * 0.3;
    const cyr = Math.cos(ry), syr = Math.sin(ry), cxr = Math.cos(rx), sxr = Math.sin(rx);

    // core glow behind the nodes
    const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6);
    core.addColorStop(0, 'rgba(153,140,253,0.20)');
    core.addColorStop(0.5, 'rgba(0,205,255,0.07)');
    core.addColorStop(1, 'rgba(215,96,251,0)');
    ctx.fillStyle = core;
    ctx.fillRect(cx - R * 1.6, cy - R * 1.6, R * 3.2, R * 3.2);

    const P = nodes.map((n) => {
      const k = 1 + 0.07 * Math.sin(t * 0.8 + n.s) + 0.04 * Math.sin(t * 0.45 + n.y * 3 + n.x * 2);
      const x = n.x * 1.28 * k, y = n.y * k, z = n.z * k;
      const x1 = x * cyr + z * syr;
      const z1 = -x * syr + z * cyr;
      const y2 = y * cxr - z1 * sxr;
      const z2 = y * sxr + z1 * cxr;
      const f = 2.4 / (3.2 - z2);
      return { x: cx + x1 * R * f, y: cy + y2 * R * f, d: (z2 + 1.15) / 2.3, m: (x / 1.28 + 1) / 2 };
    });

    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (const j of nodes[i].nb) {
        if (j < i) continue;
        const a = P[i], b = P[j];
        const c = mix((a.m + b.m) / 2);
        const al = 0.04 + 0.3 * ((a.d + b.d) / 2) ** 2;
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${al.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    for (const p of P) {
      // far nodes: bigger and fainter, like out of focus; near nodes: small and bright
      const size = (small ? 10 : 14) + (1 - p.d) * 10;
      ctx.globalAlpha = 0.18 + 0.82 * p.d * p.d;
      ctx.drawImage(sprites[Math.round(p.m * (BUCKETS - 1))], p.x - size / 2, p.y - size / 2, size, size);
    }

    for (const q of pulses) {
      if (dt) {
        q.p += q.v * dt;
        if (q.p >= 1) Object.assign(q, newPulse(q.b, q.a));
      }
      const a = P[q.a], b = P[q.b];
      const x = a.x + (b.x - a.x) * q.p;
      const y = a.y + (b.y - a.y) * q.p;
      const d = a.d + (b.d - a.d) * q.p;
      const size = small ? 16 : 22;
      ctx.globalAlpha = 0.25 + 0.75 * d;
      ctx.drawImage(white, x - size / 2, y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  };

  const loop = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    draw((now - start) / 1000, dt);
    raf = requestAnimationFrame(loop);
  };

  const sync = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (mq.matches) {
      draw(0, 0);
    } else if (visible && !document.hidden) {
      raf = requestAnimationFrame(loop);
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    },
    { passive: true },
  );
  mq.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('resize', () => {
    if (mq.matches) draw(0, 0);
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      sync();
    }).observe(canvas);
  }
  start = performance.now();
  sync();
}
