import { mountApp, icon, toast, pill } from '../js/components.js';
import { users, initials, ago } from '../js/data.js';

const list = users.map((u) => ({ ...u }));
let q = '', role = 'All';
mountApp({ role: 'admin', active: 'users', title: 'Users', html: `
  <div class="flex between wrap"><div class="iwrap" style="min-width:260px">${icon('search', 18)}<input class="input" id="q" placeholder="Search name or email"></div>
    <div class="tabs" id="tabs">${['All', 'Student', 'Company'].map((r) => `<button data-k="${r}" class="${r === 'All' ? 'on' : ''}">${r}</button>`).join('')}</div></div>
  <div class="card"><div class="tbl-wrap" id="t"></div></div>`, after() {
  const draw = () => {
    const rows = list.filter((u) => (role === 'All' || u.role === role) && (u.name + u.email).toLowerCase().includes(q.toLowerCase()));
    document.getElementById('t').innerHTML = `<table><thead><tr><th>User</th><th>Role</th><th>Joined</th><th>Status</th><th></th></tr></thead><tbody>${rows.map((u) => `<tr><td><div class="flex"><div class="avatar">${initials(u.name)}</div><div><b>${u.name}</b><div class="muted xs">${u.email}</div></div></div></td><td>${u.role}</td><td>${ago(u.joined)}</td><td>${pill(u.status === 'active' ? 'active' : 'removed').replace('Removed', 'Suspended')}</td>
      <td><button class="btn btn-sm ${u.status === 'active' ? 'btn-danger' : 'btn-success'}" data-id="${u.id}">${u.status === 'active' ? 'Suspend' : 'Reinstate'}</button></td></tr>`).join('') || '<tr><td colspan="5" class="center muted">No users found</td></tr>'}</tbody></table>`;
  };
  document.getElementById('q').oninput = (e) => { q = e.target.value; draw(); };
  document.getElementById('tabs').onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; role = b.dataset.k; document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('on', x === b)); draw(); };
  document.getElementById('t').onclick = (e) => { const b = e.target.closest('[data-id]'); if (!b) return; const u = list.find((x) => x.id === +b.dataset.id); u.status = u.status === 'active' ? 'suspended' : 'active'; draw(); toast(`${u.name} ${u.status === 'active' ? 'reinstated' : 'suspended'}`); };
  draw();
} });
