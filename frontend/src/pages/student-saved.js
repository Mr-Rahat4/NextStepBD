import { mountApp, oppCard, emptyState } from '../js/components.js';
import { byId, savedIds } from '../js/data.js';

mountApp({ role: 'student', active: 'saved', title: 'Saved opportunities', html: `<div class="flex between wrap"><p class="muted" id="c"></p></div><div class="cards-grid" id="g"></div>`, after() {
  const g = document.getElementById('g');
  const draw = () => {
    const items = savedIds().map(byId).filter(Boolean);
    document.getElementById('c').textContent = `${items.length} saved ${items.length === 1 ? 'opportunity' : 'opportunities'}. We will remind you before deadlines.`;
    g.innerHTML = items.length ? items.map(oppCard).join('') : `<div style="grid-column:1/-1">${emptyState('bookmark', 'No saved opportunities', 'Tap the bookmark icon on any listing to keep it here.', '<a class="btn btn-primary" href="/opportunities.html">Browse opportunities</a>')}</div>`;
    window.__reveal?.();
  };
  g.addEventListener('saved-change', () => setTimeout(draw, 250));
  draw();
} });
