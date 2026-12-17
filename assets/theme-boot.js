/* Runs in <head> so a saved Light/Dark choice applies before the page paints.
   The choice lives in data-mode, so a host page that sets data-theme can't undo it. */
try { const s = localStorage.getItem('dfm-theme'); if (s) document.documentElement.dataset.mode = s; } catch (e) {}
