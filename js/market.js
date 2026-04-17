// Tab filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const catalystSections = document.querySelectorAll('.catalyst-section');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat;
    filterBtns.forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
    catalystSections.forEach(s => s.classList.toggle('active', s.dataset.cat === cat));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Accordion
function toggle(header) {
  const card = header.closest('.catalyst-card');
  card.classList.toggle('open');
}