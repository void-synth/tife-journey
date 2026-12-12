interface Star { x: number; y: number; r: number; p: number; s: number }
interface Spark { x: number; y: number; vx: number; vy: number; l: number }
export interface Sky { setProgress(v: number): void; full(): void }
export function initSky(cv: HTMLCanvasElement, reduced: boolean): Sky {
  const c = cv.getContext("2d")!; let w = 0, h = 0, prog = 0, mx = 0, my = 0, t = 0;
  let stars: Star[] = [], sparks: Spark[] = [], shoot: { x: number; y: number; l: number } | null = null;
  const N = 36, heart = (i: number) => { const a = (i / N) * Math.PI * 2, k = Math.min(w, h * 0.7) * 0.02;
    return { x: w / 2 + 16 * Math.sin(a) ** 3 * k, y: h * 0.42 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * k }; };
  const size = () => { const d = devicePixelRatio || 1; w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from({ length: Math.round(w * h / 6500) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.3, p: Math.random() * 6, s: 0.5 + Math.random() * 1.5 })); };
  addEventListener("resize", size); size();
  addEventListener("pointermove", (e) => { mx = e.clientX / w - 0.5; my = e.clientY / h - 0.5; if (!reduced && Math.random() < 0.4) spark(e.clientX, e.clientY, 1); });
  addEventListener("pointerdown", (e) => spark(e.clientX, e.clientY, 10));
  const spark = (x: number, y: number, n: number) => { if (reduced) return; for (let i = 0; i < n; i++) sparks.push({ x, y, vx: (Math.random() - 0.5) * 3, vy: (Math.random() - 0.5) * 3 - 0.5, l: 1 }); };
  const frame = () => { t += 0.016; c.clearRect(0, 0, w, h);
    for (const s of stars) { c.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * s.s + s.p)); c.fillStyle = "#dfe9ff"; c.beginPath(); c.arc(s.x - mx * s.r * 14, s.y - my * s.r * 14, s.r, 0, 7); c.fill(); }
    const n = Math.floor(prog * N); c.globalAlpha = 0.5 + prog * 0.4; c.strokeStyle = "#9db8ff"; c.lineWidth = 1.2; c.shadowColor = "#6f95ff"; c.shadowBlur = 12; c.setLineDash([2, 6]);
    c.beginPath(); for (let i = 0; i <= n; i++) { const p = heart(i % N); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); } c.stroke(); c.setLineDash([]);
    c.fillStyle = "#ffe2a0"; for (let i = 0; i <= n && i < N; i += 3) { const p = heart(i); c.beginPath(); c.arc(p.x, p.y, 2.6, 0, 7); c.fill(); }
    c.shadowBlur = 0;
    if (!reduced) { if (!shoot && Math.random() < 0.004) shoot = { x: Math.random() * w, y: Math.random() * h * 0.4, l: 1 };
      if (shoot) { c.globalAlpha = shoot.l; const g = c.createLinearGradient(shoot.x, shoot.y, shoot.x - 90, shoot.y - 45); g.addColorStop(0, "#fff"); g.addColorStop(1, "transparent"); c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(shoot.x, shoot.y); c.lineTo(shoot.x - 90, shoot.y - 45); c.stroke(); shoot.x += 9; shoot.y += 4.5; shoot.l -= 0.02; if (shoot.l <= 0) shoot = null; } }
    for (const p of sparks) { p.x += p.vx; p.y += p.vy; p.l -= 0.025; c.globalAlpha = Math.max(p.l, 0); c.fillStyle = "#ffe2a0"; c.fillRect(p.x, p.y, 2.5, 2.5); }
    sparks = sparks.filter((p) => p.l > 0); c.globalAlpha = 1; requestAnimationFrame(frame); };
  frame();
  return { setProgress: (v) => { prog = Math.min(1, Math.max(0, v)); }, full: () => { prog = 1; } };
}
