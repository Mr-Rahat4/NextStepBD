import { mountApp, icon } from '../js/components.js';
import { adminStats as s, weekly, pendingCompanies, pendingPostings, reports, activity, initials } from '../js/data.js';

const stat = (cls, ic, n, l) => `<div class="card stat reveal"><div class="feat-ic ${cls}">${icon(ic, 24)}</div><div><b>${n.toLocaleString('en-US')}</b><br><small>${l}</small></div></div>`;
const max = Math.max(...weekly.map((w) => w[1]));
const stu = Math.round((s.students / s.users) * 100), co = 100 - stu;
const todo = (ic, n, t, href, cls) => `<a class="list-row" href="${href}"><span class="badge ${cls}" style="padding:10px;border-radius:12px">${icon(ic, 18)}</span><div class="grow"><b class="small">${n} ${t}</b></div>${icon('arrow', 16)}</a>`;

mountApp({ role: 'admin', active: 'dashboard', title: 'Platform overview', html: `
  <div class="grid g4">${stat('', 'users', s.users, 'Total users')}${stat('g', 'building', s.companies, 'Companies')}${stat('a', 'briefcase', s.postings, 'Postings')}${stat('p', 'send', s.applications, 'Applications')}</div>
  <div class="two-col"><div class="grid">
    <div class="card"><div class="card-title"><h3>New applications, last 7 days</h3><span class="badge b-active">+12%</span></div><div class="bars">${weekly.map(([d, v]) => `<div><span>${v}</span><i style="height:${(v / max) * 100}%"></i>${d}</div>`).join('')}</div></div>
    <div class="card"><div class="card-title"><h3>Recent activity</h3></div>${activity.map(([ic, a, t, w]) => `<div class="list-row"><span class="badge b-short" style="padding:9px;border-radius:12px">${icon(ic, 16)}</span><div class="grow"><b class="small">${a}</b><div class="muted xs">${t}</div></div><span class="muted xs">${w} ago</span></div>`).join('')}</div></div>
  <aside class="grid"><div class="card"><div class="card-title"><h3>Needs your attention</h3></div>
    ${todo('shield', pendingCompanies.length, 'companies awaiting verification', '/admin/companies.html', 'b-pending')}${todo('briefcase', pendingPostings.length, 'postings to review', '/admin/postings.html', 'b-review')}${todo('flag', reports.filter((r) => r.status === 'open').length, 'open reports', '/admin/reports.html', 'b-rejected')}</div>
    <div class="card"><div class="card-title"><h3>Users by role</h3></div><div class="flex" style="gap:24px"><div class="ring donut" style="--p:${stu};--s:130px"><span style="font-size:1.1rem">${s.users.toLocaleString('en-US')}</span></div>
      <div class="legend"><span><i style="background:var(--brand)"></i>Students ${stu}%</span><span><i style="background:var(--surface-2);border:1px solid var(--border)"></i>Companies ${co}%</span></div></div></div></aside></div>
  <p class="xs muted">Figures are sample data for the interface preview.</p>` });
