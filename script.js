const $ = s => document.querySelector(s);
const root = document.documentElement, nav = $('#nav'), menu = $('#menu'), theme = $('#theme');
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

// Scroll reveal
const sections = document.querySelectorAll('main section:not(.hero)');
if ('IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(list => list.forEach(item => {
    if (item.isIntersecting) { item.target.classList.add('show'); watcher.unobserve(item.target); }
  }), { threshold: 0.08 });
  sections.forEach(el => { el.classList.add('reveal'); watcher.observe(el); });
}

const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Problem solving: [sequence, answer, wrong, wrong]
const puzzles = [
  ['2, 4, 8, 16, ?', 32, 24, 30],
  ['1, 4, 9, 16, ?', 25, 20, 24],
  ['1, 1, 2, 3, 5, ?', 8, 7, 10],
  ['3, 6, 11, 18, ?', 27, 25, 29],
  ['100, 90, 81, 73, ?', 66, 64, 65]
];
let current = 0;
function showPuzzle() {
  const [question, answer, ...others] = puzzles[current];
  $('#question').textContent = question;
  $('#result').textContent = '';
  $('#answers').replaceChildren(...shuffle([answer, ...others]).map(value => {
    const b = document.createElement('button');
    b.textContent = value;
    b.onclick = () => {
      const right = value === answer;
      b.className = right ? 'right' : 'wrong';
      $('#result').textContent = right ? 'Correct! Well done.' : 'Not quite, try again.';
    };
    return b;
  }));
}
$('#next').onclick = () => { current = (current + 1) % puzzles.length; showPuzzle(); };
showPuzzle();

// Memory game
const icons = ['🤖', '🧠', '💻', '🚀', '⭐', '🎨', '📚', '💡'];
let picked = [], moves = 0, pairs = 0, timer;
function startGame() {
  clearTimeout(timer);
  picked = []; moves = 0; pairs = 0;
  $('#status').textContent = 'Moves: 0';
  $('#board').replaceChildren(...shuffle([...icons, ...icons]).map(icon => {
    const card = document.createElement('button');
    card.setAttribute('aria-label', 'Hidden card');
    card.onclick = () => {
      if (picked.length === 2 || card.textContent) return;
      card.textContent = icon;
      card.classList.add('open');
      card.setAttribute('aria-label', icon);
      picked.push(card);
      if (picked.length < 2) return;
      moves++;
      const [a, b] = picked;
      if (a.textContent === b.textContent) { pairs++; picked = []; }
      else timer = setTimeout(() => {
        picked.forEach(c => { c.textContent = ''; c.className = ''; c.setAttribute('aria-label', 'Hidden card'); });
        picked = [];
      }, 800);
      $('#status').textContent = pairs === icons.length ? `You won in ${moves} moves!` : `Moves: ${moves}`;
    };
    return card;
  }));
}
$('#restart').onclick = startGame;
startGame();
