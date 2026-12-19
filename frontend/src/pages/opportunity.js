import { publicNav, footer, initGlobal, oppCard, icon, emptyState, openModal, toast } from '../js/components.js';
import { byId, opportunities, matchScore, missingSkills, hasSkill, student, money, daysLeft, fmtDate, ago, savedIds } from '../js/data.js';

const o = byId(new URLSearchParams(location.search).get('id'));
const root = document.getElementById('root');

if (!o) {
  root.innerHTML = `${publicNav('opp')}<main class="container section">${emptyState('briefcase', 'Opportunity not found', 'It may have been removed or the link is incorrect.', '<a class="btn btn-primary" href="/opportunities.html">Browse opportunities</a>')}</main>${footer()}`;
  initGlobal();
} else {
  document.title = `${o.title} · NextStepBD`;
  const m = matchScore(o), miss = missingSkills(o), dl = daysLeft(o);
  const applied = () => JSON.parse(localStorage.getItem('nsb_applied') || '[]').includes(o.id);
  const similar = opportunities.filter((x) => x.id !== o.id && (x.category === o.category || x.kind === o.kind)).slice(0, 2);
  const saved = savedIds().includes(o.id);

  root.innerHTML = `${publicNav('opp')}<main class="container">
  <div class="detail-head"><a class="muted small" href="/opportunities.html">← Back to opportunities</a>
    <div class="card detail-card mt"><div class="logo-tile lg" style="background:${o.grad}">${o.company[0]}</div>
      <div style="flex:1;min-width:240px"><h1 style="font-size:clamp(1.6rem,3vw,2.3rem)">${o.title}</h1>
        <div class="muted mt" style="margin-top:6px">${o.company} ${o.verified ? `<span class="verified" title="Verified company">${icon('shield', 16)}</span> <span class="xs">Verified</span>` : '<span class="badge b-pending">Not yet verified</span>'}</div>
        <div class="chips mt"><span class="chip">${icon('pin', 13)}${o.city}</span><span class="chip">${o.mode}</span><span class="chip chip-brand">${o.kind}</span><span class="chip">${icon('wallet', 13)}${money(o)}</span><span class="chip">${o.openings} openings</span></div></div>
      <div class="flex col" style="min-width:180px"><button class="btn btn-primary btn-lg" id="apply">${icon('send', 18)} Apply now</button><button class="btn btn-outline" data-save="${o.id}" style="${saved ? 'color:var(--brand);border-color:var(--brand)' : ''}">${icon('bookmark', 18)} ${saved ? 'Saved' : 'Save for later'}</button></div></div></div>
  <div class="detail"><div class="grid">
    <div class="card prose"><h3>About the role</h3><p>${o.about}</p><h3>What you will do</h3><ul class="ticks">${o.responsibilities.map((r) => `<li>${icon('check', 18)}<span>${r}</span></li>`).join('')}</ul>
      <h3>Requirements</h3><ul class="ticks">${o.requirements.map((r) => `<li>${icon('check', 18)}<span>${r}</span></li>`).join('')}</ul>
      <h3>Skills</h3><div class="chips">${o.skills.map((s) => `<span class="tag ${hasSkill(student.skills, s) ? 'have' : 'miss'}">${hasSkill(student.skills, s) ? '✓ ' : ''}${s}</span>`).join('')}</div>
      <p class="xs mt">Green skills are already on your profile. Amber skills are worth adding.</p></div>
    ${similar.length ? `<div><h3 class="mb">Similar opportunities</h3><div class="cards-grid two">${similar.map(oppCard).join('')}</div></div>` : ''}</div>
    <aside class="grid sticky">
      <div class="card"><div class="flex"><div class="ring" style="--p:${m};--s:84px;--c:var(--green)"><span>${m}%</span></div><div><b>Your match</b><div class="muted small">${m >= 80 ? 'Strong fit for your skills' : m >= 60 ? 'Good fit, a few gaps' : 'Stretch role, worth learning towards'}</div></div></div>
        ${miss.length ? `<div class="divider"></div><div class="small muted mb">Skills to add</div><div class="chips">${miss.map((s) => `<span class="tag miss">${s}</span>`).join('')}</div>` : '<div class="divider"></div><div class="notice ok">You have every listed skill.</div>'}</div>
      <div class="card"><h3 class="mb">Job overview</h3>
        <div class="info-row"><span>Deadline</span><b>${fmtDate(o.deadline)} ${dl <= 7 ? `<span class="badge b-pending">${dl}d left</span>` : ''}</b></div>
        <div class="info-row"><span>Posted</span><b>${ago(o.postedDaysAgo)}</b></div><div class="info-row"><span>Type</span><b>${o.kind}</b></div>
        <div class="info-row"><span>Pay</span><b>${money(o)}</b></div><div class="info-row"><span>Location</span><b>${o.city}, Bangladesh</b></div><div class="info-row"><span>Work mode</span><b>${o.mode}</b></div></div>
      <div class="card"><div class="flex"><div class="logo-tile" style="background:${o.grad}">${o.company[0]}</div><div><b>${o.company}</b><div class="muted xs">${o.companyType}</div></div></div>
        <button class="btn btn-ghost btn-sm mt" id="report" style="color:var(--red)">${icon('flag', 16)} Report this posting</button></div>
    </aside></div></main>${footer()}`;
  initGlobal();

  const applyBtn = document.getElementById('apply');
  const markApplied = () => { applyBtn.innerHTML = `${icon('check', 18)} Applied`; applyBtn.disabled = true; };
  if (applied()) markApplied();
  applyBtn.onclick = () => {
    const mdl = openModal(`<div class="modal-head"><div><h3>Apply to ${o.title}</h3><p class="muted small">${o.company}</p></div><button class="icon-btn" data-close>${icon('x', 18)}</button></div>
      <form id="af" class="grid" style="gap:16px">
        <div class="field"><label>Your CV</label><label class="card flex" style="padding:14px;cursor:pointer;border-color:var(--brand)"><input type="radio" checked name="cv" style="accent-color:var(--brand)"><span style="color:var(--brand)">${icon('file', 22)}</span><div style="flex:1"><b class="small">${student.cv.name}</b><div class="muted xs">${student.cv.size} · updated ${student.cv.updated}</div></div></label></div>
        <div class="field"><label for="cn">Cover note <span class="muted">(optional)</span></label><textarea class="textarea" id="cn" maxlength="500" placeholder="Tell them why you are a good fit…"></textarea><span class="xs muted" id="cc">0 / 500</span></div>
        <div class="flex" style="justify-content:flex-end"><button type="button" class="btn btn-outline" data-close>Cancel</button><button class="btn btn-primary">Submit application</button></div></form>`);
    mdl.el.querySelector('#cn').oninput = (e) => (mdl.el.querySelector('#cc').textContent = `${e.target.value.length} / 500`);
    mdl.el.querySelector('#af').onsubmit = (e) => {
      e.preventDefault();
      // UI phase: POST /api/applications replaces this.
      const a = JSON.parse(localStorage.getItem('nsb_applied') || '[]'); localStorage.setItem('nsb_applied', JSON.stringify([...a, o.id]));
      mdl.close(); markApplied(); toast('Application submitted. Track it in My applications.');
    };
  };
  document.getElementById('report').onclick = () => toast('Report sent to the admin team');
}
