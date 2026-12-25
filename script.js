/* Happy Birthday, Ravi — simplified journey.
   Edit the words in CONFIG below. */
const CONFIG = {
  reasons: [
    { title: "Family First", text: "Your own words guide how you live. Your family comes first, and it shows in everything you do." },
    { title: "Steadiness", text: "You bring calm and clarity to the people around you." },
    { title: "Respect for Tradition", text: "You carry our traditions with sincerity and care." },
    { title: "Dependability", text: "People can count on you, and that means a great deal." },
    { title: "Quiet Strength", text: "You lead without needing attention." },
    { title: "A Good Heart", text: "Your kindness is what people remember most." }
  ],
  quiz: [
    { q: "What comes first for Ravi?", opts: ["Work", "Family", "Recognition"], a: 1 },
    { q: "What does Ravi value most in people?", opts: ["Loyalty and care", "Being noticed", "Money"], a: 0 },
    { q: "How would you describe Ravi?", opts: ["Dependable and kind", "Hard to know", "Always in a hurry"], a: 0 }
  ],
  letter: `Dear Ravi,

On your birthday, I wanted to say what many of us feel but do not always say out loud. You have been a steady presence in our family, and your example means more than you may realise.

Your own words say it best: my family comes first. That is how you live, and it has shown us what loyalty and care look like.

I hope this year brings you good health, peace of mind, and every blessing your heart is set on. Thank you for being who you are.

With love and respect,
Your Cousin`
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

/* ═══════════ MUSIC (soft, optional) ═══════════ */
let actx = null, musicOn = false, musicTimer = null;
const FREQ = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const MEL = [['G4', .4], ['G4', .2], ['A4', .4], ['G4', .4], ['C5', .4], ['B4', .8], ['R', .2], ['G4', .4], ['G4', .2], ['A4', .4], ['G4', .4], ['D5', .4], ['C5', .8], ['R', .2], ['G4', .4], ['G4', .2], ['G5', .4], ['E5', .4], ['C5', .4], ['B4', .4], ['A4', .8], ['R', .2], ['F5', .4], ['F5', .2], ['E5', .4], ['C5', .4], ['D5', .4], ['C5', 1.2]];
function ensureCtx() { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); }
function playNote(f, t, d) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .05);
}
function scheduleMelody() {
  if (!musicOn) return;
  let t = actx.currentTime + .1;
  for (const [n, d] of MEL) { if (n !== 'R') playNote(FREQ[n], t, d * .9); t += d; }
  musicTimer = setTimeout(scheduleMelody, (t - actx.currentTime) * 1000 + 1200);
}
function startMusic() { ensureCtx(); if (musicOn) return; musicOn = true; $('#music-btn').textContent = '♫'; scheduleMelody(); }
function stopMusic() { musicOn = false; clearTimeout(musicTimer); $('#music-btn').textContent = '♪'; }
$('#music-btn').addEventListener('click', () => musicOn ? stopMusic() : startMusic());

/* ═══════════ SCENE NAVIGATION ═══════════ */
const scenes = $$('.scene');
let current = 0;
const prog = $('#progress');
scenes.forEach(() => prog.appendChild(document.createElement('span')));
function updateDots() { [...prog.children].forEach((d, i) => d.classList.toggle('on', i <= current)); }
function goTo(i) {
  if (i < 0 || i >= scenes.length) return;
  scenes[current].classList.remove('active');
  current = i;
  scenes[i].classList.add('active');
  updateDots();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (i === 1 && !musicOn) { /* music stays off until the user taps ♪ */ }
}
$$('[data-next]').forEach((b) => b.addEventListener('click', () => goTo(current + 1)));
$$('[data-back]').forEach((b) => b.addEventListener('click', () => goTo(current - 1)));
updateDots();

/* ═══════════ SCENE 2 · REASONS (3D flip cards) ═══════════ */
const grid = $('#reason-grid');
CONFIG.reasons.forEach((r) => {
  const card = document.createElement('button');
  card.className = 'reason tilt';
  card.setAttribute('aria-expanded', 'false');
  card.innerHTML = `<span class="reason-inner"><span class="face front"><span class="reason-title">${r.title}</span><span class="hint">Select</span></span><span class="face back"><span class="reason-text">${r.text}</span></span></span>`;
  card.addEventListener('click', () => {
    const on = card.getAttribute('aria-expanded') !== 'true';
    card.setAttribute('aria-expanded', String(on));
  });
  grid.appendChild(card);
});

/* ═══════════ SCENE 3 · PHOTO VIEWER ═══════════ */
const box = $('#lightbox');
$$('.glassb').forEach((b) => b.addEventListener('click', () => {
  $('#lightbox-img').src = b.dataset.photo;
  $('#lightbox-img').alt = b.dataset.caption || '';
  $('#lightbox-cap').textContent = b.dataset.caption || '';
  box.classList.add('open');
  $('#lb-close').focus();
}));
const closeBox = () => box.classList.remove('open');
$('#lb-close').addEventListener('click', closeBox);
box.addEventListener('click', (e) => { if (e.target === box) closeBox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBox(); });

/* ═══════════ SCENE 4 · QUIZ ═══════════ */
let qi = 0, score = 0;
function renderQuiz() {
  const card = $('#quiz-card');
  if (qi >= CONFIG.quiz.length) {
    card.innerHTML = `<h3>You scored ${score} of ${CONFIG.quiz.length}</h3><p>${score === CONFIG.quiz.length ? 'You know Ravi well.' : 'Thank you for playing along.'}</p>`;
    return;
  }
  const q = CONFIG.quiz[qi];
  card.innerHTML = `<p class="q-count">Question ${qi + 1} of ${CONFIG.quiz.length}</p><h3>${q.q}</h3><div class="opts">${q.opts.map((o, i) => `<button class="opt-btn" data-i="${i}">${o}</button>`).join('')}</div>`;
  card.querySelectorAll('.opt-btn').forEach((btn) => btn.addEventListener('click', () => {
    const pick = +btn.dataset.i;
    if (pick === q.a) score++;
    card.querySelectorAll('.opt-btn').forEach((b, j) => {
      b.disabled = true;
      if (j === q.a) b.classList.add('correct');
      else if (j === pick) b.classList.add('wrong');
    });
    setTimeout(() => { qi++; renderQuiz(); }, 900);
  }));
}
renderQuiz();

/* ═══════════ SCENE 5 · LETTER ═══════════ */
let letterStarted = false;
function openLetter() {
  if (letterStarted) return;
  letterStarted = true;
  $('#envelope').classList.add('open');
  $('#env-hint').style.display = 'none';
  setTimeout(() => { $('#letter-paper').hidden = false; typeLetter(); }, 700);
}
$('#envelope').addEventListener('click', openLetter);
$('#envelope').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); } });
function typeLetter() {
  const el = $('#letter-text'), text = CONFIG.letter;
  let i = 0;
  const t = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(t); }, 22);
}

/* ═══════════ SCENE 6 · REPLAY ═══════════ */
$('#replay-btn').addEventListener('click', () => {
  qi = 0; score = 0; renderQuiz();
  $('#envelope').classList.remove('open');
  $('#env-hint').style.display = '';
  $('#letter-paper').hidden = true;
  $('#letter-text').textContent = '';
  letterStarted = false;
  goTo(0);
});

/* ═══════════ 3D EFFECTS ═══════════ */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Floating glossy spheres drifting at different depths
(function spawnBubbles() {
  const wrap = $('#bubbles');
  if (!wrap || reduceMotion) return;
  for (let i = 0; i < 16; i++) {
    const b = document.createElement('span');
    const size = 24 + Math.random() * 90;
    b.className = 'sphere';
    b.style.width = b.style.height = size + 'px';
    b.style.left = (Math.random() * 100) + '%';
    b.style.animationDuration = (14 + Math.random() * 18) + 's';
    b.style.animationDelay = (-Math.random() * 20) + 's';
    b.style.setProperty('--depth', (Math.random() * 120 - 60) + 'px');
    wrap.appendChild(b);
  }
})();

// Tilt toward the pointer with a moving glare
function bindTilt(el, max = 14) {
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', ((0.5 - y) * max).toFixed(2) + 'deg');
    el.style.setProperty('--ry', ((x - 0.5) * max).toFixed(2) + 'deg');
    el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
  };
  const onLeave = () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerleave', onLeave);
}
if (!reduceMotion) {
  document.querySelectorAll('.tilt, .tilt-zone').forEach((el) => bindTilt(el, el.classList.contains('tilt-zone') ? 10 : 14));
}
