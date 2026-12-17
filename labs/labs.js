/*
  The list of labs. To add a new lab:
  1. Put its folder in labs/<name>/ with an index.html (and its images).
  2. Add one entry at the TOP of this array.
  The labs page and the home page both read this list.
*/
window.LABS = [
  {
    slug: 'decide-for-me',
    title: 'Decide For Me: from a sketch to an AI iPhone app',
    summary: 'Turn a hand-drawn sketch into a native SwiftUI app that weighs two options against your priorities, using Stitch, Antigravity, Firebase and Gemini.',
    tools: ['SwiftUI', 'Stitch', 'Antigravity', 'Firebase', 'Gemini'],
    steps: 16,
    image: 'app-home.png'
  }
];

/* Draws the lab cards into any element with data-labs. base = path from the page to the labs folder. */
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  document.querySelectorAll('[data-labs]').forEach(box => {
    const base = box.dataset.labs, max = +box.dataset.max || Infinity;
    box.innerHTML = window.LABS.slice(0, max).map(l => `
      <a class="lab" href="${base}${esc(l.slug)}/index.html">
        <div class="shot">${l.image ? `<img src="${base}${esc(l.slug)}/${esc(l.image)}" alt="" loading="lazy">` : ''}</div>
        <div class="body">
          <span class="meta">Codelab · ${l.steps} steps</span>
          <h3>${esc(l.title)}</h3>
          <p>${esc(l.summary)}</p>
          <ul class="chips">${l.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <span class="go">Open the lab →</span>
        </div>
      </a>`).join('');
  });
}
