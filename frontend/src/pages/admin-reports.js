import { mountApp, icon, toast, pill } from '../js/components.js';
import { reports, ago } from '../js/data.js';

const list = reports.map((r) => ({ ...r }));
let cur = 'open';
mountApp({ role: 'admin', active: 'reports', title: 'Reports', html: `<div class="tabs" id="tabs"></div><div class="card"><div class="tbl-wrap" id="t"></div></div>`, after() {
  const draw = () => {
    document.getElementById('tabs').innerHTML = [['open', 'Open'], ['resolved', 'Resolved']].map(([k, l]) => `<button data-k="${k}" class="${cur === k ? 'on' : ''}">${l}<em>${list.filter((r) => r.status === k).length}</em></button>`).join('');
    const rows = list.filter((r) => r.status === cur);
    document.getElementById('t').innerHTML = rows.length ? `<table><thead><tr><th>Reported item</th><th>Type</th><th>Reason</th><th>When</th><th>Status</th><th></th></tr></thead><tbody>${rows.map((r) => `<tr><td><b>${r.target}</b><div class="muted xs">by ${r.by}</div></td><td>${r.type}</td><td>${r.reason}</td><td>${ago(r.when)}</td><td>${pill(r.status)}</td>
      <td>${r.status === 'open' ? `<div class="flex" style="gap:6px"><button class="btn btn-sm btn-danger" data-a="${r.id}">Take action</button><button class="btn btn-sm btn-ghost" data-d="${r.id}">Dismiss</button></div>` : ''}</td></tr>`).join('')}</tbody></table>` : `<div class="empty" style="border:0"><div class="em-ic">${icon('flag', 28)}</div><h3>Nothing here</h3><p>No ${cur} reports.</p></div>`;
  };
  document.getElementById('tabs').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { cur = b.dataset.k; draw(); } };
  document.getElementById('t').onclick = (e) => {
    const a = e.target.closest('[data-a]'), d = e.target.closest('[data-d]'); const id = +(a?.dataset.a ?? d?.dataset.d); if (!id) return;
    list.find((r) => r.id === id).status = 'resolved'; draw(); toast(a ? 'Item removed and reporter notified' : 'Report dismissed');
  };
  draw();
} });
