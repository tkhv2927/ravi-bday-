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
})();
