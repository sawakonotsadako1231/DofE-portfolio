// Local preferences are stored only in this browser.
const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const themeButton = document.querySelector('#theme');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  save('portfolio-theme', theme);
}
setTheme(read('portfolio-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
function setMenu(open) { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); }
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menu.focus(); } });
const tasks = [...document.querySelectorAll('#tasks input')];
let completed = [];
try { const stored = JSON.parse(read('portfolio-tasks') || '[]'); if (Array.isArray(stored)) completed = stored; } catch {}
tasks.forEach(task => { task.checked = completed.includes(task.value); task.addEventListener('change', updateProgress); });
function updateProgress() {
  const checked = tasks.filter(task => task.checked).map(task => task.value);
  document.querySelector('#progress').value = checked.length;
  document.querySelector('#progress-text').textContent = `${checked.length} of ${tasks.length} topics completed`;
  save('portfolio-tasks', JSON.stringify(checked));
}
updateProgress();
document.querySelector('#reset').addEventListener('click', () => { tasks.forEach(task => { task.checked = false; }); updateProgress(); });
