/* Happy Birthday, Ravi — tribute page behaviour.
   Edit the words directly in index.html. */
(function () {
  // Scroll reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Qualities: select to expand
  document.querySelectorAll('.quality').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  // Photo viewer
  const box = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-cap');
  const close = () => box.classList.remove('open');
  document.querySelectorAll('.frame').forEach((btn) => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.photo;
      img.alt = btn.dataset.caption || '';
      cap.textContent = btn.dataset.caption || '';
      box.classList.add('open');
      document.getElementById('lb-close').focus();
    });
  });
  document.getElementById('lb-close').addEventListener('click', close);
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  // Scroll progress line
  const bar = document.getElementById('progress-bar');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Stagger siblings so groups cascade in
  document.querySelectorAll('.gallery, .qualities').forEach((group) => {
    [...group.children].forEach((el, i) => el.style.setProperty('--d', (i * 120) + 'ms'));
  });

  // Quote: split into words that fade in one by one
  const q = document.querySelector('#quote blockquote p');
  if (q) {
    const frag = document.createDocumentFragment();
    let i = 0;
    q.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const span = document.createElement('span');
          span.className = 'w';
          span.style.setProperty('--i', i++);
          span.textContent = part;
          frag.appendChild(span);
        });
      } else {
        frag.appendChild(n.cloneNode(true));
      }
    });
    q.replaceChildren(frag);
  }

  // Letter: paragraphs fade in in order
  document.querySelectorAll('#letter-card p').forEach((p, i) => p.style.setProperty('--i', i));

  // Gold dust drifting in the hero
  const cv = document.getElementById('dust');
  if (cv && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = cv.getContext('2d');
    let W, H, dots = [];
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    size();
    addEventListener('resize', size);
    for (let k = 0; k < 46; k++) dots.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: .6 + Math.random() * 1.6, vx: (Math.random() - .5) * .15, vy: -.05 - Math.random() * .18, a: .15 + Math.random() * .35, p: Math.random() * 6.28 });
    const tick = (t) => {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        d.x += d.vx + Math.sin(t / 1800 + d.p) * .15; d.y += d.vy;
        if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
        const tw = d.a * (.6 + .4 * Math.sin(t / 900 + d.p));
        ctx.beginPath(); ctx.fillStyle = 'rgba(230,211,165,' + tw.toFixed(3) + ')';
        ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
})();
