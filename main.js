// === THEME TOGGLE ===
const root = document.documentElement;
const toggleBtn = document.getElementById('theme-toggle');

const saved = localStorage.getItem('miden-theme') || 'dark';
root.setAttribute('data-theme', saved);
updateToggleLabel(saved);

toggleBtn.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('miden-theme', next);
  updateToggleLabel(next);
});

function updateToggleLabel(theme) {
  toggleBtn.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
}

// === MOBILE MENU ===
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});
