const tabs = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.news-section');

function activate(tabId) {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabId));
  sections.forEach(s => {
    s.classList.toggle('active', s.id === `tab-${tabId}`);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

tabs.forEach(t => t.addEventListener('click', () => activate(t.dataset.tab)));