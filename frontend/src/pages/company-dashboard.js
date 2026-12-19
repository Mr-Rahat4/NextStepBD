import { mountApp, icon, pill } from '../js/components.js';
import { company, companyPostings, applicants, weekly, fmtDate, ago, initials, daysLeft } from '../js/data.js';

const stat = (cls, ic, n, l) => `<div class="card stat reveal"><div class="feat-ic ${cls}">${icon(ic, 24)}</div><div><b>${n}</b><br><small>${l}</small></div></div>`;
const totalApps = companyPostings.reduce((s, p) => s + p.applicants, 0);
const stages = [['Applied', 100], ['Shortlisted', 46], ['Interview', 24], ['Selected', 9]];
const max = Math.max(...weekly.map((w) => w[1]));

mountApp({ role: 'company', active: 'dashboard', title: 'Dashboard', html: `
  ${company.status === 'verified' ? `<div class="notice ok">${icon('shield', 22)}<span><b>${company.name} is verified.</b> Your postings are reviewed and published after admin approval.</span></div>` : ''}
  <div class="welcome"><div><h2>Hiring dashboard</h2><p>${applicants.filter((a) => a.stage === 'applied').length} new applicants are waiting for review.</p></div><a class="btn" href="/company/post.html">${icon('plus', 18)} Post opportunity</a></div>
  <div class="grid g4">${stat('', 'briefcase', companyPostings.filter((p) => p.status === 'approved').length, 'Active postings')}${stat('g', 'users', totalApps, 'Total applicants')}${stat('a', 'eye', companyPostings.reduce((s, p) => s + p.views, 0).toLocaleString('en-US'), 'Posting views')}${stat('p', 'calendar', 3, 'Interviews this week')}</div>
  <div class="two-col"><div class="grid">
    <div class="card"><div class="card-title"><h3>Your postings</h3><a class="btn btn-sm btn-outline" href="/company/post.html">${icon('plus', 16)} New</a></div><div class="tbl-wrap"><table><thead><tr><th>Title</th><th>Status</th><th>Applicants</th><th>Deadline</th><th></th></tr></thead><tbody>
      ${companyPostings.map((p) => `<tr><td><b>${p.title}</b><div class="muted xs">${p.kind}</div></td><td>${pill(p.status)}</td><td>${p.applicants}</td><td>${daysLeft({ deadline: p.deadline }) > 0 ? fmtDate(p.deadline) : '<span class="muted">Ended</span>'}</td><td><a class="btn btn-sm btn-ghost" href="/company/applicants.html">View</a></td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><div class="card-title"><h3>Applications this week</h3><span class="muted xs">All postings</span></div><div class="bars">${weekly.map(([d, v]) => `<div><span>${v}</span><i style="height:${(v / max) * 100}%"></i>${d}</div>`).join('')}</div></div></div>
  <aside class="grid">
    <div class="card"><div class="card-title"><h3>Hiring funnel</h3></div><div class="funnel">${stages.map(([l, v]) => `<div><span>${l}</span><div class="bar"><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join('')}</div><p class="xs muted mt">Share of applicants reaching each stage (sample data).</p></div>
    <div class="card"><div class="card-title"><h3>Top candidates</h3><a class="btn btn-sm btn-ghost" href="/company/applicants.html">All</a></div>
      ${[...applicants].sort((a, b) => b.match - a.match).slice(0, 4).map((a) => `<div class="list-row"><div class="avatar">${initials(a.name)}</div><div class="grow"><b class="small">${a.name}</b><div class="muted xs">${a.uni}</div></div><span class="badge b-selected">${a.match}%</span></div>`).join('')}</div>
  </aside></div>` });
