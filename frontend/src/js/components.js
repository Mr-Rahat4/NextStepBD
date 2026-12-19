import '../css/styles.css';
import { matchScore, money, deadlineText, savedIds, student, initials, STATUS } from './data.js';

/* ---------- icons ---------- */
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  bookmark: '<path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1Z"/><path d="M4 22v-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54Z"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 3v4M17 5h4M5 17v4M3 19h4"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>', menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>', grad: '<path d="m22 10-10-5L2 10l10 5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  wallet: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15V9M12 15V5M17 15v-3"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
  laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
};
export const icon = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] ?? ''}</svg>`;

/* ---------- theme, fonts, global behaviours ---------- */
export function initGlobal() {
  if (!document.querySelector('link[data-fonts]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.dataset.fonts = '1';
    l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    document.head.append(l);
  }
  applyTheme(localStorage.getItem('nsb_theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-theme-toggle]');
    if (t) { applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); }
    const burger = e.target.closest('.nav-burger');
    if (burger) document.querySelector('.nav-links')?.classList.toggle('open');
    const save = e.target.closest('[data-save]');
    if (save) toggleSave(save);
    const menu = e.target.closest('.menu-btn,.scrim');
    if (menu) { document.querySelector('.sidebar')?.classList.toggle('open'); document.querySelector('.scrim')?.classList.toggle('on'); }
  });
  const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && (x.target.classList.add('in'), io.unobserve(x.target))), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  window.__reveal = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
}
function applyTheme(t) {
  document.documentElement.dataset.theme = t; localStorage.setItem('nsb_theme', t);
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => (b.innerHTML = icon(t === 'dark' ? 'sun' : 'moon', 18)));
}
function toggleSave(btn) {
  const id = Number(btn.dataset.save); let s = savedIds();
  const on = !s.includes(id); s = on ? [...s, id] : s.filter((x) => x !== id);
  localStorage.setItem('nsb_saved', JSON.stringify(s)); btn.classList.toggle('on', on);
  toast(on ? 'Saved to your bookmarks' : 'Removed from bookmarks');
  btn.dispatchEvent(new CustomEvent('saved-change', { bubbles: true, detail: { id, on } }));
}

/* ---------- toast / modal / drawer ---------- */
export function toast(msg, type = 'ok') {
  let box = document.querySelector('.toasts');
  if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.append(box); }
  const t = document.createElement('div'); t.className = `toast ${type === 'err' ? 'err' : ''}`;
  t.innerHTML = `${icon(type === 'err' ? 'alert' : 'check', 18)}<span>${msg}</span>`; box.append(t);
  setTimeout(() => { t.style.opacity = 0; t.style.transition = '.3s'; setTimeout(() => t.remove(), 300); }, 3200);
}
function overlay(cls, inner, box) {
  const w = document.createElement('div'); w.className = cls; w.innerHTML = inner; document.body.append(w);
  const close = () => w.remove();
  w.addEventListener('click', (e) => { if (e.target === w || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
  return { el: w.querySelector(box), close };
}
export const openModal = (html) => overlay('modal-wrap', `<div class="modal" role="dialog" aria-modal="true">${html}</div>`, '.modal');
export const openDrawer = (html) => overlay('drawer-wrap', `<aside class="drawer" role="dialog" aria-modal="true">${html}</aside>`, '.drawer');

/* ---------- public layout ---------- */
export function publicNav(active = '') {
  const a = (h, t, k) => `<a href="${h}" class="${active === k ? 'active' : ''}">${t}</a>`;
  return `<header class="nav"><div class="container nav-in">
    <a class="logo" href="/"><span class="logo-mark">N</span><span>NextStep<b>BD</b></span></a>
    <nav class="nav-links">${a('/opportunities.html', 'Opportunities', 'opp')}${a('/#how', 'How it works', 'how')}${a('/#features', 'Features', 'feat')}${a('/register.html?role=company', 'For companies', 'co')}</nav>
    <div class="nav-cta"><button class="icon-btn" data-theme-toggle aria-label="Toggle theme"></button><a class="btn btn-ghost" href="/login.html">Log in</a><a class="btn btn-primary" href="/register.html">Get started</a></div>
    <button class="icon-btn nav-burger" aria-label="Menu">${icon('menu', 20)}</button></div></header>`;
}
export const footer = () => `<footer class="footer"><div class="container"><div class="foot-grid">
  <div><a class="logo" href="/"><span class="logo-mark">N</span><span>NextStep<b>BD</b></span></a><p class="muted small mt" style="max-width:300px">Internships and first jobs for students and fresh graduates across Bangladesh.</p></div>
  <div><h4>Students</h4><ul><li><a href="/opportunities.html">Browse opportunities</a></li><li><a href="/register.html">Create profile</a></li><li><a href="/login.html">Track applications</a></li></ul></div>
  <div><h4>Companies</h4><ul><li><a href="/register.html?role=company">Post an opportunity</a></li><li><a href="/login.html">Recruiter login</a></li><li><a href="/#features">Verification</a></li></ul></div>
  <div><h4>Platform</h4><ul><li><a href="/#how">How it works</a></li><li><a href="/#features">Features</a></li><li><a href="/login.html">Admin</a></li></ul></div></div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} NextStepBD. All rights reserved.</span><span>Made for Bangladeshi students</span></div></div></footer>`;

/* ---------- app shell (sidebar + topbar) ---------- */
const MENUS = {
  student: [['/student/dashboard.html', 'grid', 'Dashboard', 'dashboard'], ['/opportunities.html', 'briefcase', 'Find opportunities', 'opp'], ['/student/applications.html', 'send', 'My applications', 'applications'], ['/student/saved.html', 'bookmark', 'Saved', 'saved'], ['/student/profile.html', 'user', 'My profile', 'profile']],
  company: [['/company/dashboard.html', 'grid', 'Dashboard', 'dashboard'], ['/company/post.html', 'plus', 'Post opportunity', 'post'], ['/company/applicants.html', 'users', 'Applicants', 'applicants'], ['/company/profile.html', 'building', 'Company profile', 'profile']],
  admin: [['/admin/dashboard.html', 'grid', 'Overview', 'dashboard'], ['/admin/companies.html', 'shield', 'Company verification', 'companies'], ['/admin/postings.html', 'briefcase', 'Posting approvals', 'postings'], ['/admin/reports.html', 'flag', 'Reports', 'reports'], ['/admin/users.html', 'users', 'Users', 'users']],
};
const WHO = { student: [student.name, 'Student'], company: ['Nexa Tech Ltd', 'Recruiter'], admin: ['Platform Admin', 'Administrator'] };
const BADGE = { student: { applications: 1 }, company: { applicants: 12 }, admin: { companies: 4, postings: 4, reports: 3 } };

export function mountApp({ role, active, title, html, after }) {
  const [name, sub] = WHO[role];
  const links = MENUS[role].map(([h, ic, t, k]) => `<a class="side-link ${active === k ? 'active' : ''}" href="${h}">${icon(ic, 20)}${t}${BADGE[role][k] ? `<span class="n">${BADGE[role][k]}</span>` : ''}</a>`).join('');
  document.getElementById('root').innerHTML = `<div class="app">
    <aside class="sidebar"><a class="logo" href="/"><span class="logo-mark">N</span><span>NextStep<b>BD</b></span></a>
      <div class="side-label">${sub} workspace</div>${links}
      <div class="side-foot">${role === 'student' ? `<div class="upgrade"><b>Boost your profile</b><p>Complete your profile to unlock better matches.</p><a class="btn btn-sm btn-block" style="background:#fff;color:#4338ca" href="/student/profile.html">Complete now</a></div>` : ''}
        <a class="side-link" href="/login.html" data-logout>${icon('logout', 20)}Log out</a></div></aside>
    <div class="scrim"></div>
    <div class="main"><header class="topbar"><button class="icon-btn menu-btn" aria-label="Open menu">${icon('menu', 20)}</button><h2>${title}</h2><div class="sp"></div>
      <div class="iwrap tb-search">${icon('search', 18)}<input class="input" placeholder="Search…" aria-label="Search"></div>
      <button class="icon-btn" data-theme-toggle aria-label="Toggle theme"></button>
      <button class="icon-btn" id="bellBtn" aria-label="Notifications">${icon('bell', 18)}<i class="dot"></i></button>
      <div class="flex" style="gap:10px"><div class="avatar">${initials(name)}</div><div class="small" style="line-height:1.25"><b>${name}</b><br><span class="muted xs">${sub}</span></div></div></header>
      <main class="content">${html}</main></div></div>`;
  initGlobal();
  document.getElementById('bellBtn').onclick = () => openNotifications(role);
  after?.();
}
async function openNotifications(role) {
  const { studentNotifications } = await import('./data.js');
  const items = role === 'student' ? studentNotifications : [
    { icon: 'users', tone: 'b-short', text: '12 new applicants this week', sub: 'Frontend Developer Intern', time: '1h' },
    { icon: 'shield', tone: 'b-selected', text: 'Your company is verified', sub: 'You can publish postings', time: '2d' }];
  openDrawer(`<div class="modal-head"><h3>Notifications</h3><button class="icon-btn" data-close>${icon('x', 18)}</button></div>
    ${items.map((n) => `<div class="list-row"><span class="badge ${n.tone}" style="padding:10px;border-radius:12px">${icon(n.icon, 18)}</span><div class="grow"><b class="small">${n.text}</b><div class="muted xs">${n.sub}</div></div><span class="muted xs">${n.time}</span></div>`).join('')}`);
}

/* ---------- shared fragments ---------- */
export const statusBadge = (s) => {
  const cls = { applied: 'b-applied', review: 'b-review', short: 'b-short', interview: 'b-interview', selected: 'b-selected', rejected: 'b-rejected', withdrawn: 'b-withdrawn' }[s] ?? 'b-pending';
  return `<span class="badge ${cls}">${STATUS[s] ?? s}</span>`;
};
export const pill = (s) => `<span class="badge b-${s}">${s[0].toUpperCase() + s.slice(1)}</span>`;

export function oppCard(o) {
  const m = matchScore(o), saved = savedIds().includes(o.id);
  return `<article class="opp-card reveal">
    <div class="opp-top"><div class="logo-tile" style="background:${o.grad}">${o.company[0]}</div>
      <div class="opp-head"><a class="opp-title" href="/opportunity.html?id=${o.id}">${o.title}</a>
        <div class="muted small">${o.company} ${o.verified ? `<span class="verified" title="Verified company">${icon('shield', 14)}</span>` : ''}</div></div>
      <button class="icon-btn save-btn ${saved ? 'on' : ''}" data-save="${o.id}" aria-label="Save opportunity">${icon('bookmark', 17)}</button></div>
    <div class="chips"><span class="chip">${icon('pin', 13)}${o.city}</span><span class="chip">${o.mode}</span><span class="chip chip-brand">${o.kind}</span></div>
    <div class="opp-skills">${o.skills.slice(0, 4).map((s) => `<span class="tag">${s}</span>`).join('')}</div>
    <div class="opp-foot"><div><div class="strong">${money(o)}</div><div class="muted xs">${deadlineText(o)}</div></div>
      <div class="match" style="--p:${m}" title="${m}% match with your skills"><span>${m}%</span></div></div></article>`;
}
export const emptyState = (ic, title, text, cta = '') => `<div class="empty"><div class="em-ic">${icon(ic, 30)}</div><h3>${title}</h3><p>${text}</p>${cta}</div>`;
export const skeletons = (n = 6) => Array.from({ length: n }, () => '<div class="skel"></div>').join('');
export const ringHTML = (p, size = 88, color = '') => `<div class="ring" style="--p:${p};--s:${size}px;${color ? `--c:${color}` : ''}"><span>${p}%</span></div>`;
