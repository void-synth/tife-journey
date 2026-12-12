interface P { x: number; y: number; vx: number; vy: number; r: number; c: string; l: number }
const cols = ["#8fb4ea", "#4a74ff", "#c7dcff", "#ffffff", "#ffe2a0"];
export function initConfetti(cv: HTMLCanvasElement) {
  const c = cv.getContext("2d")!; let ps: P[] = [], raf = 0;
  const size = () => { const d = devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; c.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener("resize", size); size();
  const loop = () => { c.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of ps) { p.vy += 0.12; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.l -= 0.008; c.globalAlpha = Math.max(p.l, 0); c.fillStyle = p.c; c.font = `${p.r}px serif`; c.fillText("💙", p.x, p.y); }
    ps = ps.filter((p) => p.l > 0); raf = ps.length ? requestAnimationFrame(loop) : 0; };
  return {
    burst(x: number, y: number, n: number) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 3 + Math.random() * 7; ps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: 10 + Math.random() * 12, c: cols[i % 5], l: 1 }); } if (!raf) raf = requestAnimationFrame(loop); },
    clear() { ps = []; },
  };
}
export function initMusic(btn: HTMLButtonElement, src: string) {
  let audio: HTMLAudioElement | null = null, ctx: AudioContext | null = null, pad: GainNode | null = null, on = false;
  const build = () => {
    if (src) { audio = new Audio(src); audio.loop = true; audio.volume = 0.5; return; }
    ctx = new AudioContext(); pad = ctx.createGain(); pad.gain.value = 0; pad.connect(ctx.destination);
    [[196, 0], [246.94, 4], [293.66, 7], [392, 12]].forEach(([f, d]) => { const o = ctx!.createOscillator(), g = ctx!.createGain(), l = ctx!.createOscillator(), lg = ctx!.createGain();
      o.frequency.value = f; g.gain.value = 0.05; l.frequency.value = 0.07 + d * 0.01; lg.gain.value = 0.03; l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(pad!); o.start(); l.start(); });
  };
  const set = (v: boolean) => { if (v && !audio && !ctx) build(); on = v; btn.setAttribute("aria-pressed", String(v)); btn.setAttribute("aria-label", v ? "Mute background music" : "Play background music"); btn.classList.toggle("on", v);
    if (audio) { if (v) audio.play().catch(() => set(false)); else audio.pause(); }
    else if (ctx && pad) { void ctx.resume(); pad.gain.cancelScheduledValues(ctx.currentTime); pad.gain.linearRampToValueAtTime(v ? 1 : 0, ctx.currentTime + 2); } };
  btn.addEventListener("click", () => set(!on));
}
