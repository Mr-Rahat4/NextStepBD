import { mountApp, icon, toast, openModal, emptyState } from '../js/components.js';
import { pendingCompanies, ago } from '../js/data.js';

const list = pendingCompanies.map((c) => ({ ...c }));
mountApp({ role: 'admin', active: 'companies', title: 'Company verification', html: `<div class="card"><div class="card-title"><h3>Pending companies</h3><span class="badge b-pending" id="n"></span></div><div class="tbl-wrap" id="t"></div></div>`, after() {
  const draw = () => {
    document.getElementById('n').textContent = `${list.length} waiting`;
    document.getElementById('t').innerHTML = list.length ? `<table><thead><tr><th>Company</th><th>Type</th><th>Contact</th><th>Documents</th><th>Submitted</th><th></th></tr></thead><tbody>${list.map((c) => `<tr><td><b>${c.name}</b><div class="muted xs">${c.city}</div></td><td>${c.type}</td><td>${c.contact}<div class="muted xs">${c.email}</div></td><td>${c.docs}</td><td>${ago(c.submitted)}</td>
      <td><div class="flex" style="gap:6px"><button class="btn btn-sm btn-success" data-a="${c.id}">${icon('check', 14)} Verify</button><button class="btn btn-sm btn-danger" data-r="${c.id}">${icon('x', 14)} Reject</button></div></td></tr>`).join('')}</tbody></table>` : emptyState('shield', 'All caught up', 'No companies are waiting for verification.');
  };
  document.getElementById('t').onclick = (e) => {
    const a = e.target.closest('[data-a]'), r = e.target.closest('[data-r]');
    if (a) { const c = list.find((x) => x.id === +a.dataset.a); list.splice(list.indexOf(c), 1); draw(); toast(`${c.name} verified`); }
    if (r) { const c = list.find((x) => x.id === +r.dataset.r);
      const m = openModal(`<div class="modal-head"><h3>Reject ${c.name}</h3><button class="icon-btn" data-close>${icon('x', 18)}</button></div><div class="field"><label>Reason (sent to the company)</label><textarea class="textarea" id="why" placeholder="e.g. Trade licence is unreadable"></textarea></div><div class="flex mt" style="justify-content:flex-end"><button class="btn btn-outline" data-close>Cancel</button><button class="btn btn-danger" id="ok">Reject company</button></div>`);
      m.el.querySelector('#ok').onclick = () => { if (!m.el.querySelector('#why').value.trim()) return toast('Add a reason first', 'err'); list.splice(list.indexOf(c), 1); m.close(); draw(); toast(`${c.name} rejected`); }; }
  };
  draw();
} });
