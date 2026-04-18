// ── Category filter (desktop pills + mobile nav)
const pills = document.querySelectorAll('.pill, .mob-nav-btn');
const sections = document.querySelectorAll('.cat-section');

function setCategory(cat) {
  pills.forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
  sections.forEach(s => {
    if (cat === 'all') { s.classList.add('active'); }
    else { s.classList.toggle('active', s.dataset.category === cat); }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  searchInput.value = '';
  resetCards();
}

pills.forEach(p => p.addEventListener('click', () => setCategory(p.dataset.cat)));

// ── Search
const searchInput = document.getElementById('searchInput');

function resetCards() {
  document.querySelectorAll('.inst-card, .scenario-card').forEach(c => {
    c.style.display = '';
    c.classList.remove('highlight');
  });
}

searchInput.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) { resetCards(); return; }

  sections.forEach(s => s.classList.add('active'));
  pills.forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));

  document.querySelectorAll('.inst-card, .scenario-card').forEach(card => {
    const hay = (card.dataset.search || '') + card.textContent.toLowerCase();
    const match = hay.includes(q);
    card.style.display = match ? '' : 'none';
    card.classList.toggle('highlight', match);
  });
});

// Clear search on filter click
pills.forEach(p => p.addEventListener('click', () => { searchInput.value = ''; resetCards(); }));

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== searchInput) { e.preventDefault(); searchInput.focus(); }
  if (e.key === 'Escape') { searchInput.value = ''; resetCards(); setCategory('all'); }
});

// ── Mobile menu toggle
const mobToggle = document.getElementById('mobToggle');
const controlsBar = document.getElementById('controlsBar');
mobToggle.addEventListener('click', () => {
  const open = controlsBar.style.display === 'block';
  controlsBar.style.display = open ? '' : 'block';
  mobToggle.textContent = open ? '☰' : '✕';
});

// ── Scroll-reveal (safe for mobile — don't hide cards, just animate in)
const isMobile = window.innerWidth < 640;
if (!isMobile) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04, rootMargin: '0px 0px -20px 0px' });

  document.querySelectorAll('.inst-card, .scenario-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(18px)';
    card.style.transition = `opacity 0.4s ease ${(i % 12) * 0.04}s, transform 0.4s ease ${(i % 12) * 0.04}s`;
    observer.observe(card);
  });
}

// ── Touch feedback
document.querySelectorAll('.inst-card, .scenario-card').forEach(card => {
  card.addEventListener('touchstart', () => card.style.transform = 'scale(0.985) translateY(0)', { passive: true });
  card.addEventListener('touchend', () => card.style.transform = '', { passive: true });
});