import { mountApp, icon, oppCard, statusBadge, ringHTML } from '../js/components.js';
import { student, opportunities, myApplications, byId, matchScore, savedIds, daysLeft, fmtDate, ago, completeness, profileItems, deadlineText } from '../js/data.js';

const score = completeness();
const next = profileItems().find(([, , ok]) => !ok);
const count = (s) => myApplications.filter((a) => a.status === s).length;
const recs = [...opportunities].sort((a, b) => matchScore(b) - matchScore(a)).slice(0, 4);
const strong = recs.filter((o) => matchScore(o) >= 80).length, iv = myApplications.filter((a) => a.status === 'interview').length;
const interview = myApplications.find((a) => a.status === 'interview');
const soon = opportunities.filter((o) => savedIds().includes(o.id) || myApplications.some((a) => a.oppId === o.id)).filter((o) => daysLeft(o) > 0).sort((a, b) => daysLeft(a) - daysLeft(b)).slice(0, 3);
const stat = (cls, ic, n, l) => `<div class="card stat reveal"><div class="feat-ic ${cls}">${icon(ic, 24)}</div><div><b>${n}</b><br><small>${l}</small></div></div>`;

mountApp({ role: 'student', active: 'dashboard', title: 'Dashboard', html: `
  <div class="welcome"><div><h2>Welcome back, ${student.name.split(' ')[0]} 👋</h2><p>You have ${strong} strong ${strong === 1 ? "match" : "matches"} and ${iv} upcoming ${iv === 1 ? "interview" : "interviews"}.</p></div><a class="btn" href="/opportunities.html">${icon('search', 18)} Find opportunities</a></div>
  <div class="grid g4">${stat('', 'send', myApplications.length, 'Applications')}${stat('g', 'star', count('short') + count('interview'), 'Shortlisted')}${stat('a', 'calendar', count('interview'), 'Interviews')}${stat('p', 'bookmark', savedIds().length, 'Saved')}</div>
  <div class="two-col"><div class="grid">
    <div><div class="card-title"><h3>Recommended for you</h3><a class="btn btn-sm btn-ghost" href="/opportunities.html">See all ${icon('arrow', 16)}</a></div><div class="cards-grid two">${recs.map(oppCard).join('')}</div></div>
    <div class="card"><div class="card-title"><h3>Recent applications</h3><a class="btn btn-sm btn-ghost" href="/student/applications.html">View all</a></div>
      ${myApplications.slice(0, 4).map((a) => { const o = byId(a.oppId); return `<div class="list-row"><div class="logo-tile" style="background:${o.grad}">${o.company[0]}</div><div class="grow"><b class="small">${o.title}</b><div class="muted xs">${o.company} · applied ${ago(a.applied).toLowerCase()}</div></div>${statusBadge(a.status)}</div>`; }).join('')}</div></div>
  <aside class="grid">
    <div class="card"><div class="flex">${ringHTML(score, 92)}<div><h3>Profile strength</h3><div class="muted small">${score < 100 ? 'Almost there' : 'Complete'}</div></div></div>
      ${next ? `<div class="divider"></div><div class="small muted">Next step</div><div class="flex between"><b class="small">${next[0]}</b><span class="badge b-short">+${next[1]}%</span></div><a class="btn btn-outline btn-sm btn-block mt" href="/student/profile.html">Complete profile</a>` : ''}</div>
    ${interview ? `<div class="card" style="border-color:var(--brand)"><div class="flex"><span class="badge b-interview" style="padding:10px;border-radius:12px">${icon('calendar', 20)}</span><div><b>Upcoming interview</b><div class="muted xs">${byId(interview.oppId).company}</div></div></div><div class="divider"></div><div class="info-row"><span>When</span><b>${interview.interview.when}</b></div><div class="info-row"><span>Mode</span><b>${interview.interview.mode}</b></div><button class="btn btn-primary btn-sm btn-block mt">Join link</button></div>` : ''}
    <div class="card"><div class="card-title"><h3>Closing soon</h3>${icon('clock', 18)}</div>${soon.map((o) => `<div class="list-row"><div class="grow"><a class="small strong" href="/opportunity.html?id=${o.id}">${o.title}</a><div class="muted xs">${o.company}</div></div><span class="badge ${daysLeft(o) <= 3 ? 'b-rejected' : 'b-pending'}">${deadlineText(o)}</span></div>`).join('') || '<p class="muted small">Nothing closing soon.</p>'}</div>
  </aside></div>` });
