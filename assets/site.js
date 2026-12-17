/* Shared script: Light/Dark toggle (same storage key as the Decide For Me codelab), mobile menu, missing photos */
{
const root = document.documentElement, tb = document.getElementById('theme');
const isDark = () => { const t = root.dataset.mode || root.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
const paint = () => { const d = isDark(); tb.classList.toggle('dark', d); tb.querySelector('span').textContent = d ? 'Dark' : 'Light'; tb.setAttribute('aria-pressed', d); };
tb.addEventListener('click', () => { root.dataset.mode = isDark() ? 'light' : 'dark'; try { localStorage.setItem('dfm-theme', root.dataset.mode); } catch (e) {} paint(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });
paint();

const menu = document.getElementById('menu'), links = document.querySelector('.links');
if (menu) {
  menu.addEventListener('click', () => { const o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); menu.setAttribute('aria-expanded', false); } });
}

/* Event photos: an <img> whose file isn't uploaded yet is removed, so the designed placeholder shows instead */
const drop = img => img.remove();
document.querySelectorAll('img[data-optional]').forEach(img => {
  if (img.complete && !img.naturalWidth) drop(img); else img.addEventListener('error', () => drop(img));
});
}

/* "Show more" on long experience entries */
document.querySelectorAll('.fold .more').forEach(btn => {
  btn.addEventListener('click', () => {
    const box = btn.closest('.fold'), open = box.classList.toggle('open');
    btn.textContent = open ? 'Show less' : 'Show more';
    btn.setAttribute('aria-expanded', open);
  });
});
