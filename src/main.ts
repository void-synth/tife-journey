import "./style.css";
import { CONFIG as C } from "./config";
import { initSky } from "./sky";
import { initConfetti, initMusic } from "./fx";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let wn = 0;
const words = (s: string) => s.split(" ").map((w) => `<span class="w" style="transition-delay:${wn++ * 90}ms">${w}</span>`).join(" ");

$("app").innerHTML = `
<button class="mc" id="mc" aria-label="Play background music" aria-pressed="false">♪</button>
<header class="screen" id="intro">
  <h1 class="seq" style="animation-delay:.3s">${C.heroTitle}</h1>
  <p class="seq" style="animation-delay:1.6s">I made something for you.</p>
  <p class="big seq" style="animation-delay:3.2s">Not just a website.<br>A little journey.</p>
  <button class="btn seq" id="begin" style="animation-delay:4.6s">Begin the journey →</button>
</header>
<main id="story" hidden>
  <section><h2 class="rv">Every story starts somewhere.</h2>
  <p class="lead rv">I don’t know exactly when it happened, but somewhere along the way, you became someone who mattered to me a little more than I expected.</p></section>
  <section><h2 class="rv">${C.journeyTitle}</h2><ol class="tl">${C.timeline.map(([t, d], i) => `<li class="ti rv${i === C.timeline.length - 1 ? " last" : ""}"><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol></section>
  <section><h2 class="rv">Little things about you</h2><div class="grid">${C.cards.map(([f, b], i) => `<button class="fc rv" aria-pressed="false" style="transition-delay:${i * 90}ms"><span class="fi"><span class="fa">${f}</span><span class="fb">${b}</span></span></button>`).join("")}</div><p class="hint rv">Tap a card ✦</p></section>
  <section><div class="paper rv" id="paper"><h3>${C.letterTitle}</h3>${C.letter.map((p) => `<p>${words(p)}</p>`).join("")}<button class="seal" id="seal" aria-label="Open the letter">💙<small>tap to open</small></button></div></section>
  <section class="end"><p class="big rv">Okay… enough emotional damage. 😭</p><p class="lead rv">I have one very important question.</p><button class="btn rv" id="ask">Ask me →</button></section>
</main>
<div class="ov" id="prop" role="dialog" aria-labelledby="pn"><h1 class="l" id="pn">${C.name} 💙</h1><p class="q small l">We’ve already come this far…</p><p class="q l">Will you take the next step with me?</p><p class="sub l">${C.proposal}</p><div class="row l"><button class="btn" id="yes">YES 💙</button><button class="btn ghost" id="maybe">Maybe…</button></div></div>
<div class="ov" id="yesv" role="dialog" aria-label="Celebration"><h1 class="l tiny">WAIT… SHE SAID YES?! 😭💙</h1><p class="q l">I think this is officially the beginning of something beautiful.</p><p class="t l">${C.finalMessage}</p><div class="l"><button class="btn" id="replay">Replay our journey ↗</button></div></div>
<div class="ov" id="mayv" role="dialog" aria-label="That's okay"><h1 class="l">That’s okay. 💙</h1><p class="q l">Some things are worth taking your time with.</p><p class="t l">But just so you know…</p><p class="q small l">I’d still love to take that journey with you.</p><div class="l"><button class="btn" id="back">Think about it →</button></div></div>`;

document.title = `A little journey for ${C.name}`;
const sky = initSky($<HTMLCanvasElement>("sky"), reduced), fx = initConfetti($<HTMLCanvasElement>("confetti"));
initMusic($<HTMLButtonElement>("mc"), C.musicSrc);
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.2 });
const watch = () => document.querySelectorAll(".rv").forEach((el) => { el.classList.remove("in"); io.observe(el); });
addEventListener("scroll", () => { const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight); sky.setProgress(p); $("dawn").style.opacity = String(p * 0.9); }, { passive: true });
document.querySelectorAll<HTMLButtonElement>(".fc").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"))));
$("seal").addEventListener("click", () => $("paper").classList.add("open"));

let timers: number[] = [];
const show = (id: string) => { timers.forEach(clearTimeout); document.querySelectorAll(".ov").forEach((o) => o.classList.remove("on"));
  const o = $(id); o.classList.add("on"); o.scrollTop = 0; if (id === "prop") sky.full();
  const ls = [...o.querySelectorAll(".l")]; ls.forEach((l) => l.classList.remove("in"));
  timers = ls.map((l, i) => window.setTimeout(() => l.classList.add("in"), reduced ? 0 : 300 + i * (id === "prop" ? 1300 : 800))); };
const hide = () => document.querySelectorAll(".ov").forEach((o) => o.classList.remove("on"));

$("begin").addEventListener("click", () => { $("intro").hidden = true; $("story").hidden = false; scrollTo(0, 0); watch(); });
$("ask").addEventListener("click", () => show("prop"));
$("maybe").addEventListener("click", () => show("mayv"));
$("back").addEventListener("click", () => show("prop"));
let fw = 0;
$("yes").addEventListener("click", () => { show("yesv"); navigator.vibrate?.([80, 60, 80, 60, 200]); if (reduced) return;
  fx.burst(innerWidth / 2, innerHeight * 0.6, 90); let n = 0; fw = window.setInterval(() => { fx.burst(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.2 + Math.random() * 0.3), 40); if (++n > 6) clearInterval(fw); }, 700); });
$("replay").addEventListener("click", () => { hide(); clearInterval(fw); fx.clear(); $("paper").classList.remove("open"); $("story").hidden = true; $("intro").hidden = false; scrollTo(0, 0); sky.setProgress(0);
  document.querySelectorAll<HTMLElement>("#intro .seq").forEach((e) => { e.style.animation = "none"; void e.offsetHeight; e.style.animation = ""; }); });
