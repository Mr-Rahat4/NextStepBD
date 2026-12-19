import { mountApp, icon, toast, emptyState } from '../js/components.js';
import { pendingPostings, ago } from '../js/data.js';

const list = pendingPostings.map((p) => ({ ...p }));
mountApp({ role: 'admin', active: 'postings', title: 'Posting approvals', html: `<div class="grid" id="g"></div>`, after() {
  const g = document.getElementById('g');
  const draw = () => {
    g.innerHTML = list.length ? list.map((p) => `<div class="card reveal in" style="${p.flag ? 'border-color:var(--amber)' : ''}"><div class="flex wrap"><div style="flex:1;min-width:240px"><div class="flex" style="gap:8px"><b>${p.title}</b><span class="chip chip-brand">${p.kind}</span></div><div class="muted small">${p.company} · ${p.city} · submitted ${ago(p.submitted).toLowerCase()}</div>
      ${p.flag ? `<div class="notice mt" style="padding:10px 14px">${icon('alert', 18)}<span><b>Flagged:</b> ${p.flag}</span></div>` : ''}</div>
      <div class="flex"><button class="btn btn-outline btn-sm">${icon('eye', 16)} Preview</button><button class="btn btn-success btn-sm" data-a="${p.id}">${icon('check', 16)} Approve</button><button class="btn btn-danger btn-sm" data-r="${p.id}">${icon('x', 16)} Reject</button></div></div></div>`).join('') : emptyState('briefcase', 'No postings to review', 'New postings from verified companies will appear here.');
  };
  g.onclick = (e) => {
    const a = e.target.closest('[data-a]'), r = e.target.closest('[data-r]'); const id = +(a?.dataset.a ?? r?.dataset.r); if (!id) return;
    const p = list.find((x) => x.id === id); list.splice(list.indexOf(p), 1); draw(); toast(a ? `"${p.title}" approved and published` : `"${p.title}" rejected`);
  };
  draw();
} });
