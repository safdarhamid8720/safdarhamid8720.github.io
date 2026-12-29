const $ = s => document.querySelector(s);
const root = document.documentElement, nav = $('#nav'), menu = $('#menu'), theme = $('#theme'), box = $('#box');
root.classList.add('js');

function setTheme(t) {
  root.dataset.theme = t;
  theme.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
}
try { setTheme(localStorage.getItem('theme') || 'dark'); } catch (e) {}
theme.onclick = () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
};

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };

document.querySelectorAll('.photo img').forEach(img => {
  const missing = () => { img.hidden = true; };
  img.addEventListener('error', missing);
  if (img.complete && !img.naturalWidth && img.loading !== 'lazy') missing();
  if (!img.closest('#trophies, #certificates')) return;
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  const open = () => {
    const big = box.querySelector('img');
    big.src = img.src; big.alt = img.alt;
    box.showModal();
  };
  img.onclick = open;
  img.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
});
$('#close').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };
$('#year').textContent = new Date().getFullYear();
