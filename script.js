/* ══════════════════════════════════════════════════════════
   🎂  PERSONALIZE HERE — change these and the whole site updates!
   ══════════════════════════════════════════════════════════ */
const CONFIG = {
  name: "Ravi",                    // ← birthday person's name
  from: "Your Cousin ❤️",          // ← your sign-off in the letter
  candleCount: 5,                  // ← number of candles on the cake
};
/* ══════════════════════════════════════════════════════════ */

const $ = (s) => document.querySelector(s);

// Apply name everywhere
document.title = `Happy Birthday ${CONFIG.name}! 🎂`;
$("#hero-name").textContent = CONFIG.name.toUpperCase();
$("#cake-name").textContent = `★ ${CONFIG.name.toUpperCase()} ★`;
$("#letter-name").textContent = CONFIG.name;
$("#finale-name").textContent = CONFIG.name;
$("#letter-from").textContent = `— ${CONFIG.from}`;
$("#year").textContent = new Date().getFullYear();

/* ─────────────── CONFETTI (pure canvas, no libraries) ─────────────── */
const canvas = $("#confetti-canvas"), ctx = canvas.getContext("2d");
let W, H, particles = [], rafId = null;
const COLORS = ["#ffd166", "#ff6b9d", "#4ecdc4", "#a06cd5", "#ff9f45", "#ffffff", "#06d6a0"];
function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
addEventListener("resize", resize); resize();

function burst(x, y, count = 120, power = 11) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, v = (Math.random() * 0.7 + 0.3) * power;
    particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4,
      size: Math.random() * 7 + 4, color: COLORS[(Math.random() * COLORS.length) | 0],
      rot: Math.random() * 360, vr: Math.random() * 14 - 7,
      life: 1, decay: Math.random() * 0.008 + 0.004,
      shape: Math.random() > 0.35 ? "rect" : "circle",
    });
  }
  if (!rafId) tick();
}
function tick() {
  ctx.clearRect(0, 0, W, H);
  particles = particles.filter(p => p.life > 0 && p.y < H + 30);
  for (const p of particles) {
    p.vy += 0.16; p.vx *= 0.99; p.vy *= 0.995;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= p.decay;
    ctx.save(); ctx.globalAlpha = Math.max(p.life, 0);
    ctx.translate(p.x, p.y); ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  rafId = particles.length ? requestAnimationFrame(tick) : (ctx.clearRect(0, 0, W, H), null);
}
function confettiRain(duration = 2600) {
  const end = Date.now() + duration;
  (function frame() {
    burst(Math.random() * W, -10, 6, 3);
    if (Date.now() < end) setTimeout(() => requestAnimationFrame(frame), 40);
  })();
}

/* ─────────────── FLOATING BALLOONS ─────────────── */
const bg = $("#balloons-bg"), BALLOONS = ["🎈", "🎈", "🥳", "✨", "🎉"];
function spawnBalloon() {
  const b = document.createElement("span");
  b.className = "bg-balloon";
  b.textContent = BALLOONS[(Math.random() * BALLOONS.length) | 0];
  b.style.left = Math.random() * 96 + "vw";
  b.style.fontSize = Math.random() * 1.6 + 1.4 + "rem";
  b.style.animationDuration = Math.random() * 7 + 9 + "s";
  bg.appendChild(b);
  setTimeout(() => b.remove(), 17000);
}
for (let i = 0; i < 5; i++) setTimeout(spawnBalloon, i * 900);
setInterval(spawnBalloon, 4200);

/* ─────────────── HERO ENTRANCE CONFETTI ─────────────── */
setTimeout(() => confettiRain(2200), 700);

/* ─────────────── GIFT BOX ─────────────── */
$("#gift-box").addEventListener("click", function () {
  if (this.classList.contains("opened")) return;
  this.classList.add("opened");
  $("#gift-hint").textContent = "🎊 Surprise! 🎊";
  const r = this.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 160, 13);
  setTimeout(() => { burst(innerWidth * 0.2, innerHeight * 0.4, 80, 9); burst(innerWidth * 0.8, innerHeight * 0.4, 80, 9); }, 250);
  const msg = $("#gift-message");
  msg.classList.remove("hidden");
  setTimeout(() => msg.scrollIntoView({ behavior: "smooth", block: "center" }), 650);
});
$("#more-confetti").addEventListener("click", () => confettiRain(2400));

/* ─────────────── CAKE CANDLES ─────────────── */
const candlesWrap = $("#candles");
let litCount = CONFIG.candleCount;
for (let i = 0; i < CONFIG.candleCount; i++) {
  const c = document.createElement("button");
  c.className = "candle"; c.type = "button";
  c.setAttribute("aria-label", `Blow out candle ${i + 1}`);
  c.innerHTML = `<span class="flame"></span><span class="candle-stick"></span>`;
  c.addEventListener("click", () => blowCandle(c));
  candlesWrap.appendChild(c);
}
function blowCandle(c) {
  if (c.classList.contains("out")) return;
  c.classList.add("out"); litCount--;
  updateCandleStatus();
  if (litCount === 0) wishGranted();
}
function updateCandleStatus() {
  $("#candle-status").textContent =
    litCount === 0 ? "🎉 All candles out — wish made!" :
    `${litCount} candle${litCount === 1 ? "" : "s"} still lit 🕯️`;
}
function wishGranted() {
  updateCandleStatus();
  $("#blow-all").classList.add("hidden");
  $("#relight").classList.remove("hidden");
  $("#wish-reveal").classList.remove("hidden");
  confettiRain(2800);
  setTimeout(() => $("#wish-reveal").scrollIntoView({ behavior: "smooth", block: "center" }), 500);
}
$("#blow-all").addEventListener("click", () => {
  document.querySelectorAll(".candle:not(.out)").forEach((c, i) => setTimeout(() => blowCandle(c), i * 180));
});
$("#relight").addEventListener("click", function () {
  document.querySelectorAll(".candle").forEach(c => c.classList.remove("out"));
  litCount = CONFIG.candleCount;
  $("#wish-reveal").classList.add("hidden");
  $("#blow-all").classList.remove("hidden");
  this.classList.add("hidden");
  updateCandleStatus();
});
updateCandleStatus();

/* ─────────────── FLIP CARDS ─────────────── */
document.querySelectorAll(".flip-card").forEach(card => {
  const flip = () => {
    card.classList.toggle("flipped");
    if (card.classList.contains("flipped")) {
      const r = card.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + 30, 22, 5);
    }
  };
  card.addEventListener("click", flip);
  card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
});

/* ─────────────── FINALE ─────────────── */
$("#final-confetti").addEventListener("click", () => {
  confettiRain(3500);
  burst(W / 2, H * 0.6, 180, 13);
});
$("#finale-name").closest(".finale").addEventListener("click", e => {
  if (e.target.id !== "final-confetti") burst(e.clientX, e.clientY, 40, 7);
});

/* ─────────────── BIRTHDAY TUNE (WebAudio) ─────────────── */
const musicBtn = $("#music-btn");
let audioCtx = null, playing = false, timers = [];
const N = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
// [note, beats] — Happy Birthday melody
const MELODY = [
  ["G4",.75],["G4",.25],["A4",1],["G4",1],["C5",1],["B4",1.75],["",.25],
  ["G4",.75],["G4",.25],["A4",1],["G4",1],["D5",1],["C5",1.75],["",.25],
  ["G4",.75],["G4",.25],["G5",1],["E5",1],["C5",1],["B4",1],["A4",1.75],["",.25],
  ["F5",.75],["F5",.25],["E5",1],["C5",1],["D5",1],["C5",2],
];
function playNote(freq, start, dur) {
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = "triangle"; o.frequency.value = freq;
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(0.22, start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, start + dur);
  o.connect(g).connect(audioCtx.destination);
  o.start(start); o.stop(start + dur + 0.05);
}
function stopMusic() {
  timers.forEach(clearTimeout); timers = [];
  if (audioCtx) audioCtx.close().catch(() => {});
  audioCtx = null; playing = false;
  musicBtn.classList.remove("playing"); musicBtn.textContent = "🎵";
}
musicBtn.addEventListener("click", () => {
  if (playing) { stopMusic(); return; }
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  playing = true; musicBtn.classList.add("playing"); musicBtn.textContent = "⏹️";
  const beat = 0.42; let t = audioCtx.currentTime + 0.08;
  for (const [note, beats] of MELODY) {
    if (note) playNote(N[note], t, beats * beat * 0.92);
    t += beats * beat;
  }
  timers.push(setTimeout(stopMusic, (t - audioCtx.currentTime) * 1000 + 600));
});

/* ─────────────── SCROLL REVEAL ─────────────── */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
