/* Happy Birthday, Ravi — plain and simple. Edit quiz text below. */
const QUIZ = [
  { q: "What comes first for Ravi?", opts: ["Work", "Family", "Recognition"], a: 1 },
  { q: "What does Ravi value most?", opts: ["Loyalty and care", "Being noticed", "Money"], a: 0 },
  { q: "How would you describe Ravi?", opts: ["Dependable and kind", "Always in a hurry", "Hard to know"], a: 0 }
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

function show(id) {
  $$('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
}

// Lift: count down the floors, then open the doors
$('#call-lift').addEventListener('click', function () {
  const btn = this;
  btn.disabled = true;
  const floors = ['1', '2', '3', 'B', '✓'];
  let i = 0;
  const floorEl = $('#floor');
  const timer = setInterval(() => {
    floorEl.textContent = floors[i];
    i++;
    if (i >= floors.length) {
      clearInterval(timer);
      setTimeout(() => $('#doors').classList.add('open'), 300);
      setTimeout(() => show('s-welcome'), 1800);
    }
  }, 380);
});

// Simple navigation buttons
$$('[data-go]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.go === 's-quiz') startQuiz();
  show(b.dataset.go);
}));

// Photo viewer
$$('.pic').forEach((b) => b.addEventListener('click', () => {
  $('#viewer-img').src = b.dataset.photo;
  $('#viewer-img').alt = b.dataset.cap;
  $('#viewer-cap').textContent = b.dataset.cap;
  $('#viewer').hidden = false;
}));
$('#viewer-close').addEventListener('click', () => { $('#viewer').hidden = true; });
$('#viewer').addEventListener('click', (e) => { if (e.target.id === 'viewer') $('#viewer').hidden = true; });

// Quiz
let qi = 0, score = 0;
function startQuiz() { qi = 0; score = 0; renderQ(); }
function renderQ() {
  if (qi >= QUIZ.length) {
    $('#q-count').textContent = '';
    $('#q-text').textContent = 'You scored ' + score + ' of ' + QUIZ.length;
    $('#q-opts').innerHTML = '';
    $('#q-result').textContent = score === QUIZ.length ? 'Perfect!' : 'Well played!';
    $('#quiz-next').hidden = false;
    return;
  }
  const q = QUIZ[qi];
  $('#q-count').textContent = 'Question ' + (qi + 1) + ' of ' + QUIZ.length;
  $('#q-text').textContent = q.q;
  $('#q-result').textContent = '';
  $('#quiz-next').hidden = true;
  const box = $('#q-opts');
  box.innerHTML = '';
  q.opts.forEach((o, i) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.textContent = o;
    b.addEventListener('click', () => {
      [...box.children].forEach((c, j) => {
        c.disabled = true;
        if (j === q.a) c.classList.add('right');
        else if (j === i) c.classList.add('wrong');
      });
      if (i === q.a) score++;
      setTimeout(() => { qi++; renderQ(); }, 900);
    });
    box.appendChild(b);
  });
}

// Start again
$('#again').addEventListener('click', () => {
  $('#doors').classList.remove('open');
  $('#floor').textContent = 'G';
  $('#call-lift').disabled = false;
  show('s-lift');
});
