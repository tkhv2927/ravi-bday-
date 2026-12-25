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

/* ═══════════ SCENE 2 · REASONS ═══════════ */
const grid = $('#reason-grid');
CONFIG.reasons.forEach((r) => {
  const card = document.createElement('button');
  card.className = 'reason';
  card.setAttribute('aria-expanded', 'false');
  card.innerHTML = `<span class="reason-title">${r.title}</span><span class="reason-text">${r.text}</span>`;
  card.addEventListener('click', () => card.setAttribute('aria-expanded', String(card.getAttribute('aria-expanded') !== 'true')));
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
