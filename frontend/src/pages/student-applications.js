import { mountApp, icon, statusBadge, emptyState } from '../js/components.js';
import { myApplications, byId, STATUS, ago } from '../js/data.js';

const tabs = [['all', 'All'], ['applied', 'Applied'], ['review', 'In review'], ['short', 'Shortlisted'], ['interview', 'Interview'], ['selected', 'Selected'], ['rejected', 'Rejected']];
let cur = 'all', open = null;
const n = (k) => (k === 'all' ? myApplications.length : myApplications.filter((a) => a.status === k).length);

mountApp({ role: 'student', active: 'applications', title: 'My applications', html: `<div class="tabs" id="tabs"></div><div class="grid" id="list"></div>`, after() {
  const draw = () => {
    document.getElementById('tabs').innerHTML = tabs.map(([k, l]) => `<button data-k="${k}" class="${cur === k ? 'on' : ''}">${l}<em>${n(k)}</em></button>`).join('');
    const rows = myApplications.filter((a) => cur === 'all' || a.status === cur);
    document.getElementById('list').innerHTML = rows.length ? rows.map((a) => {
      const o = byId(a.oppId), isOpen = open === a.id, bad = a.status === 'rejected';
      return `<div class="card"><div class="flex wrap"><div class="logo-tile" style="background:${o.grad}">${o.company[0]}</div>
        <div class="grow" style="flex:1;min-width:200px"><a class="strong" href="/opportunity.html?id=${o.id}">${o.title}</a><div class="muted small">${o.company} · ${o.city} · applied ${ago(a.applied).toLowerCase()}</div></div>
        ${statusBadge(a.status)}<button class="btn btn-sm btn-outline" data-t="${a.id}">${isOpen ? 'Hide' : 'Track'}</button></div>
        ${isOpen ? `<div class="divider"></div><div class="two-col" style="gap:28px"><div class="timeline">${a.events.map(([e, d], i) => `<div class="tl ${i === a.events.length - 1 ? (bad ? 'bad' : 'now') : 'done'}"><b class="small">${e}</b><div class="muted xs">${ago(d)}</div></div>`).join('')}</div>
          <div>${a.interview ? `<div class="notice ok">${icon('calendar', 20)}<div><b>Interview scheduled</b><br>${a.interview.when} · ${a.interview.mode}</div></div>` : `<div class="notice" style="background:var(--surface-2);color:var(--muted)">${icon('clock', 20)}<span>${bad ? 'This application was not taken forward. Keep going, other roles match your skills.' : a.status === 'selected' ? 'Congratulations! The company will contact you by email.' : 'The company has not scheduled an interview yet.'}</span></div>`}
            ${['applied', 'review'].includes(a.status) ? '<button class="btn btn-danger btn-sm mt" data-w>Withdraw application</button>' : ''}</div></div>` : ''}</div>`;
    }).join('') : emptyState('send', 'Nothing here yet', 'Applications with this status will appear here.', '<a class="btn btn-primary" href="/opportunities.html">Browse opportunities</a>');
    window.__reveal?.();
  };
  document.getElementById('tabs').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { cur = b.dataset.k; open = null; draw(); } };
  document.getElementById('list').onclick = (e) => { const t = e.target.closest('[data-t]'); if (t) { open = open === +t.dataset.t ? null : +t.dataset.t; draw(); } };
  draw();
} });
