import { mountApp, icon, toast, openDrawer, openModal } from '../js/components.js';
import { applicants, ago, initials, student } from '../js/data.js';

const cols = [['applied', 'Applied'], ['short', 'Shortlisted'], ['interview', 'Interview'], ['selected', 'Selected'], ['rejected', 'Rejected']];
const list = applicants.map((a) => ({ ...a }));
const NEXT = { applied: 'short', short: 'interview', interview: 'selected' };

mountApp({ role: 'company', active: 'applicants', title: 'Applicants', html: `
  <div class="flex between wrap"><div class="flex"><select class="select" style="width:auto"><option>Frontend Developer Intern (38)</option><option>QA Intern (21)</option></select><span class="muted small" id="tot"></span></div>
    <div class="flex"><button class="btn btn-outline btn-sm" id="exp">${icon('download', 16)} Export list</button></div></div>
  <div class="kanban" id="k"></div>`, after() {
  const draw = () => {
    document.getElementById('tot').textContent = `${list.length} candidates, ranked by skill match`;
    document.getElementById('k').innerHTML = cols.map(([k, l]) => { const items = list.filter((a) => a.stage === k).sort((a, b) => b.match - a.match);
      return `<div class="kcol"><h4>${l}<span class="badge b-closed">${items.length}</span></h4>${items.map((a) => `<div class="kcard" data-id="${a.id}"><div class="flex"><div class="avatar">${initials(a.name)}</div><div class="grow" style="flex:1;min-width:0"><b class="small">${a.name}</b><div class="muted xs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.uni}</div></div><span class="badge b-selected">${a.match}%</span></div>
        <div class="chips">${a.skills.slice(0, 3).map((s) => `<span class="tag">${s}</span>`).join('')}</div></div>`).join('') || '<div class="muted xs center" style="padding:20px">No candidates</div>'}</div>`; }).join('');
  };
  const move = (id, stage) => { const a = list.find((x) => x.id === id); a.stage = stage; draw(); toast(`${a.name} moved to ${cols.find((c) => c[0] === stage)[1]}`); };
  document.getElementById('k').onclick = (e) => {
    const c = e.target.closest('.kcard'); if (!c) return; const a = list.find((x) => x.id === +c.dataset.id);
    const d = openDrawer(`<div class="modal-head"><h3>Candidate profile</h3><button class="icon-btn" data-close>${icon('x', 18)}</button></div>
      <div class="flex"><div class="avatar lg" style="width:64px;height:64px;font-size:1.3rem">${initials(a.name)}</div><div><h3>${a.name}</h3><div class="muted small">${a.dept} · ${a.uni}</div></div></div>
      <div class="grid g3 mt" style="gap:10px"><div class="card center" style="padding:12px"><b>${a.match}%</b><div class="muted xs">Match</div></div><div class="card center" style="padding:12px"><b>${a.cgpa}</b><div class="muted xs">CGPA</div></div><div class="card center" style="padding:12px"><b>${ago(a.applied)}</b><div class="muted xs">Applied</div></div></div>
      <h4 class="mt2 mb">Skills</h4><div class="chips">${a.skills.map((s) => `<span class="tag have">${s}</span>`).join('')}</div>
      <h4 class="mt2 mb">CV</h4><div class="flex" style="padding:12px;border:1px solid var(--border);border-radius:14px"><span style="color:var(--brand)">${icon('file', 24)}</span><div class="grow" style="flex:1"><b class="small">${a.name.replace(' ', '_')}_CV.pdf</b><div class="muted xs">PDF</div></div><button class="btn btn-sm btn-outline" id="dl">${icon('download', 16)} Download</button></div>
      <div class="divider"></div><div class="flex wrap">${NEXT[a.stage] ? `<button class="btn btn-primary" id="adv">${a.stage === 'applied' ? 'Shortlist' : a.stage === 'short' ? 'Schedule interview' : 'Select candidate'}</button>` : ''}${a.stage !== 'rejected' && a.stage !== 'selected' ? '<button class="btn btn-danger" id="rej">Reject</button>' : ''}</div>`);
    d.el.querySelector('#dl').onclick = () => toast('CV download starts (signed URL from private storage)');
    d.el.querySelector('#rej')?.addEventListener('click', () => { d.close(); move(a.id, 'rejected'); });
    d.el.querySelector('#adv')?.addEventListener('click', () => {
      if (a.stage === 'short') { d.close(); const m = openModal(`<div class="modal-head"><h3>Schedule interview</h3><button class="icon-btn" data-close>${icon('x', 18)}</button></div>
        <form class="grid" style="gap:14px" id="sf"><div class="form-grid"><div class="field"><label>Date</label><input class="input" type="date" required></div><div class="field"><label>Time</label><input class="input" type="time" value="11:00" required></div>
        <div class="field span2"><label>Mode</label><select class="select"><option>Google Meet</option><option>Zoom</option><option>Onsite</option><option>Phone</option></select></div><div class="field span2"><label>Link or address</label><input class="input" placeholder="meet.example.com/…"></div></div><button class="btn btn-primary">Send invitation</button></form>`);
        m.el.querySelector('#sf').onsubmit = (ev) => { ev.preventDefault(); m.close(); move(a.id, 'interview'); toast('Interview invitation sent to the student'); }; }
      else { d.close(); move(a.id, NEXT[a.stage]); }
    });
  };
  document.getElementById('exp').onclick = () => toast('CSV export will be generated by the API');
  draw();
} });
