/* ═══════════ Happy Birthday Ravi — V2 Story Journey ═══════════
   ✏️  EDIT EVERYTHING HERE: name, wishes, quiz, letter, coupons.      */
const CONFIG = {
  name: "Ravi",
  from: "Your Cousin ❤️",
  candleCount: 5,
  reasons: [
    { title: "Family First ❤️", text: "You live by it: 'My family comes first, remaining is secondary.' That's not just a quote, Ravi — that's who you are." },
    { title: "The Calm One 🙏", text: "Through every pooja, every temple trip, every chaos — you're the steady heart of this family." },
    { title: "Always There 🤝", text: "Big brother, best cousin, partner in every plan. You show up. Every single time." },
    { title: "Blessings Follow You 🛕", text: "The way you carry tradition with such grace inspires all of us." },
    { title: "Quiet Strength 💪", text: "You don't need the spotlight — but today, the spotlight is yours." },
    { title: "Today Is YOUR Day 🎂", text: "Eat the cake, make the wish, and know you're loved more than words can say." }
  ],
  quiz: [
    { q: "What comes first for Ravi?", opts: ["Work 💼", "Family ❤️", "Fame 🌟"], a: 1 },
    { q: "What does Ravi deserve today?", opts: ["Nothing at all", "Just a small cake", "A huge celebration 🎉"], a: 2 },
    { q: "Ravi is…", opts: ["The best cousin & brother ever 👬", "Just a friend", "A stranger"], a: 0 }
  ],
  letter: `Dear Ravi,

Happy Birthday, brother! 🎂

Today is not just your birthday — it is a celebration of everything you are: the calm in our chaos, the blessings in our prayers, and the heart of our family.

Your words say it all — "My family comes first, remaining is secondary." That is not just a quote, Ravi. That is who you are. And that is why you are the most loved person in this family.

May this year bring you all the happiness you give to everyone else. Keep shining. Keep blessing us with that smile.

Love you always,
Your Cousin ❤️`,
  coupons: [
    { title: "🍰 One Full Cake", text: "On me — your choice of flavour, your choice of size!" },
    { title: "🎬 Movie / Outing Night", text: "You pick the plan, I pay. No excuses!" },
    { title: "🤝 One Favour", text: "Anything, anytime — no questions asked." }
  ]
};

/* ── helpers ── */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ═══════════ CONFETTI ENGINE ═══════════ */
const cc = $('#confetti-canvas'), cx = cc.getContext('2d');
const fwC = $('#fireworks-canvas'), fx = fwC.getContext('2d');
let cParts = [];
function resize() { cc.width = innerWidth; cc.height = innerHeight; fwC.width = innerWidth; fwC.height = innerHeight; }
addEventListener('resize', resize); resize();
const COLORS = ['#ffd166', '#ff6b9d', '#06d6a0', '#4ecdc4', '#b388eb', '#ff922b'];
function burst(x, y, n = 90) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 7;
    cParts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, g: .12, size: 4 + Math.random() * 6, color: COLORS[i % COLORS.length], rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .3, life: 1, decay: .008 + Math.random() * .008, shape: Math.random() > .5 });
  }
}
function rain(n = 160) {
  for (let i = 0; i < n; i++) cParts.push({ x: Math.random() * cc.width, y: -20 - Math.random() * cc.height * .4, vx: (Math.random() - .5) * 2, vy: 2 + Math.random() * 3, g: .05, size: 5 + Math.random() * 6, color: COLORS[i % COLORS.length], rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .2, life: 1, decay: .002, shape: Math.random() > .5 });
}
(function cLoop() {
  cx.clearRect(0, 0, cc.width, cc.height);
  cParts = cParts.filter(p => p.life > 0 && p.y < cc.height + 30);
  for (const p of cParts) {
    p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= p.decay;
    cx.save(); cx.globalAlpha = Math.max(p.life, 0); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.color;
    if (p.shape) cx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .6); else { cx.beginPath(); cx.arc(0, 0, p.size / 2, 0, 7); cx.fill(); }
    cx.restore();
  }
  requestAnimationFrame(cLoop);
})();

/* ═══════════ FIREWORKS (finale) ═══════════ */
let fwParts = [], fwOn = false, fwTimer = null;
function fwBurst(x, y) {
  const col = COLORS[Math.floor(Math.random() * COLORS.length)];
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 6;
    fwParts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .05, life: 1, decay: .008 + Math.random() * .01, color: col, size: 2 + Math.random() * 3 });
  }
}
function fwLoop() {
  if (!fwOn) return;
  fx.clearRect(0, 0, fwC.width, fwC.height);
  fwParts = fwParts.filter(p => p.life > 0);
  for (const p of fwParts) {
    p.vy += p.g; p.x += p.vx; p.y += p.vy; p.life -= p.decay;
    fx.globalAlpha = Math.max(p.life, 0); fx.fillStyle = p.color;
    fx.beginPath(); fx.arc(p.x, p.y, p.size, 0, 7); fx.fill();
  }
  fx.globalAlpha = 1;
  requestAnimationFrame(fwLoop);
}
function startFireworks() { if (fwOn) return; fwOn = true; fwLoop(); fwTimer = setInterval(() => fwBurst(Math.random() * fwC.width, Math.random() * fwC.height * .45 + 40), 900); }
function stopFireworks() { fwOn = false; clearInterval(fwTimer); fx.clearRect(0, 0, fwC.width, fwC.height); }
$('#scene-9').addEventListener('click', e => { if (e.target.closest('button')) return; fwBurst(e.clientX, e.clientY); });

/* ═══════════ MUSIC (WebAudio Happy Birthday) ═══════════ */
let actx = null, musicOn = false, musicTimer = null;
const FREQ = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const MEL = [['G4', .4], ['G4', .2], ['A4', .4], ['G4', .4], ['C5', .4], ['B4', .8], ['R', .2], ['G4', .4], ['G4', .2], ['A4', .4], ['G4', .4], ['D5', .4], ['C5', .8], ['R', .2], ['G4', .4], ['G4', .2], ['G5', .4], ['E5', .4], ['C5', .4], ['B4', .4], ['A4', .8], ['R', .2], ['F5', .4], ['F5', .2], ['E5', .4], ['C5', .4], ['D5', .4], ['C5', 1.2]];
function ensureCtx() { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); }
function playNote(f, t, d) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .05);
}
function scheduleMelody() {
  if (!musicOn) return;
  let t = actx.currentTime + .1;
  for (const [n, d] of MEL) { if (n !== 'R') playNote(FREQ[n], t, d * .9); t += d; }
  musicTimer = setTimeout(scheduleMelody, (t - actx.currentTime) * 1000 + 900);
}
function startMusic() { ensureCtx(); if (musicOn) return; musicOn = true; $('#music-btn').textContent = '🔊'; scheduleMelody(); }
function stopMusic() { musicOn = false; clearTimeout(musicTimer); $('#music-btn').textContent = '🎵'; }
$('#music-btn').addEventListener('click', () => musicOn ? stopMusic() : startMusic());

/* ═══════════ SCENE NAVIGATION ═══════════ */
const scenes = $$('.scene');
let current = 0;
const prog = $('#progress');
for (let i = 0; i < scenes.length; i++) prog.appendChild(document.createElement('span'));
function updateDots() { [...prog.children].forEach((d, i) => d.classList.toggle('on', i <= current)); }
updateDots();
function goTo(i) {
  if (i < 0 || i >= scenes.length) return;
  if (current === 9 && i !== 9) stopFireworks();
  scenes[current].classList.remove('active');
  current = i;
  scenes[i].classList.add('active');
  updateDots();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (i === 5) initScratch();
  if (i === 9) startFireworks();
}
$$('[data-next]').forEach(b => b.addEventListener('click', () => goTo(current + 1)));
$$('[data-back]').forEach(b => b.addEventListener('click', () => goTo(current - 1)));

/* ═══════════ SCENE 0 · LOADER + GIFT ═══════════ */
const lines = ['finding the birthday person…', 'wrapping wishes…', 'lighting candles…', 'polishing bubbles…', 'almost there…'];
let li = 0;
const lTimer = setInterval(() => { li++; if (li < lines.length) $('#loader-text').textContent = lines[li]; }, 550);
setTimeout(() => {
  clearInterval(lTimer);
  $('#loader-fill').style.width = '100%';
  setTimeout(() => { $('.loader-wrap').style.display = 'none'; $('#gift-stage').hidden = false; }, 350);
}, lines.length * 550);
function openGift() {
  const r = $('#gift').getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 120);
  rain(80);
  startMusic();
  goTo(1);
}
$('#gift').addEventListener('click', openGift);
$('#gift').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGift(); } });

/* ═══════════ SCENE 2 · BALLOON POP ═══════════ */
let popped = 0;
$$('.pop-bubble').forEach(b => b.addEventListener('click', () => {
  if (b.classList.contains('popped')) return;
  b.classList.add('popped');
  const r = b.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 45);
  const w = CONFIG.reasons[+b.dataset.wish];
  const card = $('#wish-card');
  card.innerHTML = `<h3>${w.title}</h3><p>${w.text}</p>`;
  card.classList.remove('show'); void card.offsetWidth; card.classList.add('show');
  popped++;
  $('#pop-progress').textContent = `${popped} / ${CONFIG.reasons.length} popped`;
  if (popped === CONFIG.reasons.length) {
    $('#balloon-next').disabled = false;
    burst(innerWidth / 2, innerHeight / 3, 120);
  }
}));

/* ═══════════ SCENE 3 · LIGHTBOX ═══════════ */
$$('.glassb').forEach(b => b.addEventListener('click', () => {
  $('#lightbox-img').src = b.dataset.photo;
  $('#lightbox-cap').textContent = b.dataset.caption;
  $('#lightbox').style.display = 'flex';
}));
$('#lb-close').addEventListener('click', () => $('#lightbox').style.display = 'none');
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') $('#lightbox').style.display = 'none'; });

/* ═══════════ SCENE 4 · CAKE + MIC ═══════════ */
const candlesEl = $('#candles');
for (let i = 0; i < CONFIG.candleCount; i++) {
  const c = document.createElement('div');
  c.className = 'candle';
  c.innerHTML = '<div class="flame"></div>';
  c.addEventListener('click', () => { if (!c.classList.contains('out')) { c.classList.add('out'); checkCandles(); } });
  candlesEl.appendChild(c);
}
function checkCandles() {
  const left = $$('.candle:not(.out)').length;
  $('#cake-status').textContent = left > 0 ? `${left} candle${left > 1 ? 's' : ''} still lit… keep going!` : '🎉 All candles out — wish sealed!';
  if (left === 0) {
    rain(140);
    $('#secret-note').hidden = false;
    $('#cake-next').disabled = false;
    $('#relight-btn').hidden = false;
    stopMic();
  }
}
$('#relight-btn').addEventListener('click', () => {
  $$('.candle').forEach(c => c.classList.remove('out'));
  $('#secret-note').hidden = true;
  $('#cake-next').disabled = true;
  $('#relight-btn').hidden = true;
  $('#cake-status').textContent = `${CONFIG.candleCount} candles are lit… make your wish! ✨`;
});
let micStream = null, micCtx = null, micAnalyser = null, micOn = false, blow = 0;
async function startMic() {
  const status = $('#cake-status');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { status.textContent = 'Mic not supported here — tap each candle instead! 👆'; return; }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    micCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = micCtx.createMediaStreamSource(micStream);
    micAnalyser = micCtx.createAnalyser(); micAnalyser.fftSize = 512;
    src.connect(micAnalyser);
    micOn = true;
    $('#blow-meter').hidden = false;
    $('#mic-btn').textContent = '🎤 Listening… blow now!';
    micLoop();
  } catch (e) { status.textContent = 'Mic blocked — no problem! Tap each candle to blow them out 👆'; }
}
function micLoop() {
  if (!micOn) return;
  const d = new Uint8Array(micAnalyser.frequencyBinCount);
  micAnalyser.getByteTimeDomainData(d);
  let sum = 0;
  for (let i = 0; i < d.length; i++) { const v = d[i] - 128; sum += v * v; }
  const rms = Math.sqrt(sum / d.length);
  if (rms > 16) {
    blow = Math.min(1, blow + .04);
    $('#blow-fill').style.width = (blow * 100) + '%';
    if (blow >= 1) { stopMic(); blowOutAll(); }
  }
  requestAnimationFrame(micLoop);
}
function stopMic() {
  micOn = false;
  if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
  if (micCtx) { micCtx.close(); micCtx = null; }
  $('#mic-btn').textContent = '🎤 Blow with Mic';
}
function blowOutAll() { $$('.candle').forEach((c, i) => setTimeout(() => { c.classList.add('out'); checkCandles(); }, i * 180)); }
$('#mic-btn').addEventListener('click', startMic);

/* ═══════════ SCENE 5 · SCRATCH CARD ═══════════ */
let scratchInit = false, scratchMoves = 0;
function drawScratch() {
  const sc = $('#scratch-canvas'), x = sc.getContext('2d');
  const g = x.createLinearGradient(0, 0, 340, 220);
  g.addColorStop(0, '#ffd166'); g.addColorStop(.5, '#ffb703'); g.addColorStop(1, '#ffd166');
  x.fillStyle = g; x.fillRect(0, 0, 340, 220);
  x.fillStyle = '#7a4d00'; x.textAlign = 'center';
  x.font = '700 30px Georgia, serif'; x.fillText('✨ SCRATCH HERE ✨', 170, 105);
  x.font = '20px Georgia, serif'; x.fillText('with your finger!', 170, 140);
}
function initScratch() {
  if (scratchInit) return;
  scratchInit = true;
  const sc = $('#scratch-canvas');
  drawScratch();
  const x = sc.getContext('2d');
  let down = false;
  const pos = e => { const r = sc.getBoundingClientRect(); return { x: (e.clientX - r.left) * 340 / r.width, y: (e.clientY - r.top) * 220 / r.height }; };
  const erase = e => {
    const p = pos(e);
    x.globalCompositeOperation = 'destination-out';
    x.beginPath(); x.arc(p.x, p.y, 26, 0, 7); x.fill();
    if (++scratchMoves % 12 === 0) checkScratch();
  };
  sc.addEventListener('pointerdown', e => { down = true; sc.setPointerCapture(e.pointerId); erase(e); });
  sc.addEventListener('pointermove', e => { if (down) erase(e); });
  sc.addEventListener('pointerup', () => down = false);
}
function checkScratch() {
  const sc = $('#scratch-canvas'), x = sc.getContext('2d');
  const d = x.getImageData(0, 0, 340, 220).data;
  let clear = 0, total = 0;
  for (let i = 3; i < d.length; i += 32) { total++; if (d[i] < 128) clear++; }
  if (clear / total > 0.45) { sc.classList.add('done'); burst(innerWidth / 2, innerHeight / 2, 90); }
}

/* ═══════════ SCENE 6 · QUIZ ═══════════ */
let qi = 0, score = 0;
function renderQuiz() {
  const card = $('#quiz-card');
  if (qi >= CONFIG.quiz.length) {
    card.innerHTML = `<h3>${score === CONFIG.quiz.length ? '🏆 Perfect! You know Ravi best!' : '🎉 You scored ' + score + ' / ' + CONFIG.quiz.length}</h3><p>${score >= 2 ? 'Ravi is lucky to have you!' : 'Better luck next time — but Ravi still loves you!'}</p>`;
    if (score >= 2) burst(innerWidth / 2, innerHeight / 3, 100);
    return;
  }
  const q = CONFIG.quiz[qi];
  card.innerHTML = `<p class="q-count">Question ${qi + 1} of ${CONFIG.quiz.length}</p><h3>${q.q}</h3><div class="opts">${q.opts.map((o, i) => `<button class="opt-btn" data-i="${i}">${o}</button>`).join('')}</div>`;
  card.querySelectorAll('.opt-btn').forEach(btn => btn.addEventListener('click', () => {
    const pick = +btn.dataset.i;
    if (pick === q.a) score++;
    card.querySelectorAll('.opt-btn').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('correct'); else if (j === pick) b.classList.add('wrong'); });
    setTimeout(() => { qi++; renderQuiz(); }, 1100);
  }));
}
renderQuiz();

/* ═══════════ SCENE 7 · ENVELOPE + TYPEWRITER LETTER ═══════════ */
let letterStarted = false;
function openLetter() {
  if (letterStarted) return;
  letterStarted = true;
  $('#envelope').classList.add('open');
  $('#env-hint').style.display = 'none';
  setTimeout(() => { $('#letter-paper').hidden = false; typeLetter(); }, 750);
}
$('#envelope').addEventListener('click', openLetter);
$('#envelope').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); } });
function typeLetter() {
  const el = $('#letter-text'), text = CONFIG.letter;
  let i = 0;
  const t = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(t); }, 16);
}

/* ═══════════ SCENE 8 · COUPONS + RUNAWAY QUESTION ═══════════ */
const cg = $('#coupon-grid');
CONFIG.coupons.forEach(c => {
  const d = document.createElement('div');
  d.className = 'coupon';
  d.innerHTML = `<h3>${c.title}</h3><p>${c.text}</p><span class="stamp">REDEEMED ✅</span>`;
  d.addEventListener('click', () => {
    if (d.classList.contains('redeemed')) return;
    d.classList.add('redeemed');
    const r = d.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 50);
  });
  cg.appendChild(d);
});
const noBtn = $('#no-btn');
function runAway() { noBtn.style.transform = `translate(${Math.random() * 160 - 80}px, ${Math.random() * 60 - 30}px)`; }
noBtn.addEventListener('mouseenter', runAway);
noBtn.addEventListener('touchstart', e => { e.preventDefault(); runAway(); }, { passive: false });
$('#yes-btn').addEventListener('click', () => {
  $('#q-msg').textContent = 'Yay! 🎉 Best day ever — see you at the celebration!';
  burst(innerWidth / 2, innerHeight / 2, 120);
});

/* ═══════════ SCENE 9 · CERTIFICATE + REPLAY ═══════════ */
function downloadCert() {
  const c = document.createElement('canvas');
  c.width = 1200; c.height = 850;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1200, 850);
  g.addColorStop(0, '#1a0b2e'); g.addColorStop(1, '#5b2a86');
  x.fillStyle = g; x.fillRect(0, 0, 1200, 850);
  x.strokeStyle = '#ffd166'; x.lineWidth = 10; x.strokeRect(30, 30, 1140, 790);
  x.strokeStyle = 'rgba(255,209,102,.4)'; x.lineWidth = 3; x.strokeRect(50, 50, 1100, 750);
  x.textAlign = 'center';
  x.fillStyle = '#ffd166'; x.font = '700 64px Georgia, serif';
  x.fillText('Certificate of Awesome', 600, 150);
  x.fillStyle = '#fff8ec'; x.font = '32px Georgia, serif';
  x.fillText('This certifies that', 600, 240);
  x.fillStyle = '#ff6b9d'; x.font = '700 110px Georgia, serif';
  x.fillText('RAVI', 600, 360);
  x.fillStyle = '#fff8ec'; x.font = '36px Georgia, serif';
  x.fillText('is officially the Best Cousin & Brother Ever', 600, 440);
  x.font = 'italic 30px Georgia, serif'; x.fillStyle = '#ffd166';
  x.fillText('"My family comes first, remaining is secondary."', 600, 530);
  x.fillStyle = '#fff8ec'; x.font = '28px Georgia, serif';
  x.fillText('Awarded with love on ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), 600, 640);
  x.fillText('— ' + CONFIG.from, 600, 700);
  for (let i = 0; i < 70; i++) { x.fillStyle = COLORS[i % COLORS.length]; x.beginPath(); x.arc(Math.random() * 1200, Math.random() * 850, 3 + Math.random() * 5, 0, 7); x.fill(); }
  const a = document.createElement('a');
  a.download = 'Ravi-Birthday-Certificate.png';
  a.href = c.toDataURL('image/png');
  a.click();
  burst(innerWidth / 2, innerHeight / 3, 120);
}
$('#cert-btn').addEventListener('click', downloadCert);
$('#replay-btn').addEventListener('click', () => {
  resetAll();
  $('.loader-wrap').style.display = 'none';
  $('#gift-stage').hidden = false;
  goTo(0);
});
function resetAll() {
  popped = 0;
  $$('.pop-bubble').forEach(b => b.classList.remove('popped'));
  $('#wish-card').innerHTML = '<p>👆 Tap a bubble to pop it!</p>';
  $('#pop-progress').textContent = `0 / ${CONFIG.reasons.length} popped`;
  $('#balloon-next').disabled = true;
  $$('.candle').forEach(c => c.classList.remove('out'));
  $('#secret-note').hidden = true;
  $('#cake-next').disabled = true;
  $('#relight-btn').hidden = true;
  $('#cake-status').textContent = `${CONFIG.candleCount} candles are lit… make your wish! ✨`;
  blow = 0; $('#blow-fill').style.width = '0%';
  stopMic();
  const sc = $('#scratch-canvas');
  sc.classList.remove('done');
  drawScratch();
  scratchInit = false;
  qi = 0; score = 0; renderQuiz();
  $('#envelope').classList.remove('open');
  $('#env-hint').style.display = '';
  $('#letter-paper').hidden = true;
  $('#letter-text').textContent = '';
  letterStarted = false;
  $$('.coupon').forEach(c => c.classList.remove('redeemed'));
  $('#q-msg').textContent = '';
  noBtn.style.transform = '';
}
