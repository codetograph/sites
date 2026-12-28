// Particle wave for the hero: rows of dots rolling toward the viewer,
// fading cyan to violet. One still frame under Reduce Motion; pauses when
// the hero is off screen or the tab is hidden; fewer dots on small screens.

type RGB = [number, number, number];

const hex = (h: string): RGB => {
  const n = parseInt(h.replace('#', ''), 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export function startWave(canvas: HTMLCanvasElement, from = '#5CE1E6', to = '#8B7CFF') {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const a = hex(from);
  const b = hex(to);
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;
  let visible = true;
  let start = performance.now();

  const draw = (t: number) => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const small = w < 720;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cols = small ? 34 : 70;
    const rows = small ? 22 : 28;
    const horizon = small ? 0.76 : 0.5;
    const depth = 1 - horizon;
    const amp = small ? 26 : 46;
    const spread = small ? 1.8 : 1.6;
    const tt = t * 0.6;

    for (let r = 0; r < rows; r++) {
      const z = r / (rows - 1);
      const p = 0.3 + z * 0.95;
      const alpha = (0.12 + z * 0.7).toFixed(2);
      const size = 0.6 + z * (small ? 1.4 : 1.7);
      for (let k = 0; k < cols; k++) {
        const x = k / (cols - 1) - 0.5;
        const wave =
          Math.sin(x * 7 + tt * 1.4 + z * 3) * 0.5 +
          Math.cos(z * 6 - tt) * 0.35 +
          Math.sin((x + z) * 4 + tt * 0.7) * 0.25;
        const sx = w / 2 + x * w * spread * p;
        const sy = h * horizon + z * h * depth - wave * amp * p;
        if (sx < -4 || sx > w + 4 || sy > h + 4) continue;
        const m = k / (cols - 1);
        const cr = Math.round(a[0] + (b[0] - a[0]) * m);
        const cg = Math.round(a[1] + (b[1] - a[1]) * m);
        const cb = Math.round(a[2] + (b[2] - a[2]) * m);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const loop = (now: number) => {
    draw((now - start) / 1000);
    raf = requestAnimationFrame(loop);
  };

  const sync = () => {
    cancelAnimationFrame(raf);
    if (mq.matches) {
      draw(0);
    } else if (visible && !document.hidden) {
      raf = requestAnimationFrame(loop);
    }
  };

  mq.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('resize', () => {
    if (mq.matches) draw(0);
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
