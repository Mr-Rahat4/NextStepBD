import { mountApp, icon, toast, ringHTML } from '../js/components.js';
import { student, universities, divisions, projects, certs, profileItems, completeness, initials } from '../js/data.js';

const skills = [...student.skills];
const opt = (a, v) => a.map((x) => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('');
const inp = (id, l, v, span = '', type = 'text') => `<div class="field ${span}"><label for="${id}">${l}</label><input class="input" id="${id}" type="${type}" value="${v ?? ''}"></div>`;
const score = completeness();

mountApp({ role: 'student', active: 'profile', title: 'My profile', html: `
  <div class="card" style="padding:0;overflow:hidden"><div style="height:110px;background:var(--grad)"></div>
    <div class="flex wrap" style="padding:0 28px 24px;margin-top:-42px;align-items:flex-end"><div class="avatar lg">${initials(student.name)}</div>
      <div style="flex:1;min-width:220px;padding-top:44px"><h2 style="font-size:1.5rem">${student.name}</h2><div class="muted">${student.headline}</div><div class="chips mt"><span class="chip">${icon('grad', 13)}${student.university}</span><span class="chip">${icon('pin', 13)}${student.district}</span><span class="chip">CGPA ${student.cgpa}</span></div></div>
      <button class="btn btn-primary" id="save">${icon('check', 18)} Save changes</button></div></div>
  <div class="two-col"><div class="grid">
    <div class="card"><div class="card-title"><h3>Personal and academic information</h3></div><div class="form-grid">
      ${inp('n', 'Full name', student.name)}${inp('p', 'Phone', student.phone)}${inp('h', 'Headline', student.headline, 'span2')}
      <div class="field span2"><label for="u">University</label><select class="select" id="u">${opt(universities, student.university)}</select></div>
      ${inp('d', 'Department', student.department)}${inp('y', 'Current year', student.year)}${inp('c', 'CGPA', student.cgpa)}
      <div class="field"><label for="dv">Home division</label><select class="select" id="dv">${opt(divisions, student.district)}</select></div>
      <div class="field span2"><label for="b">About you</label><textarea class="textarea" id="b" placeholder="A short summary recruiters will read first…">Final-year CSE student who enjoys building clean interfaces and working with data. Looking for a frontend or analytics internship.</textarea></div></div></div>
    <div class="card"><div class="card-title"><h3>Skills</h3><span class="muted xs">Used for job matching</span></div>
      <div class="skill-input" id="sk"></div><p class="xs muted mt" style="margin-top:8px">Type a skill and press Enter. Add at least five.</p></div>
    <div class="card"><div class="card-title"><h3>Projects</h3><button class="btn btn-sm btn-outline" id="addp">${icon('plus', 16)} Add</button></div>
      ${projects.map((p) => `<div class="list-row"><span class="feat-ic" style="margin:0">${icon('laptop', 22)}</span><div class="grow"><b>${p.title}</b><div class="muted small">${p.desc}</div><a class="xs" style="color:var(--brand)" href="#">${p.url}</a></div><button class="icon-btn">${icon('edit', 16)}</button></div>`).join('')}</div>
    <div class="card"><div class="card-title"><h3>Certifications and achievements</h3><button class="btn btn-sm btn-outline" id="addc">${icon('plus', 16)} Add</button></div>
      <div class="empty" style="padding:28px"><div class="em-ic" style="width:56px;height:56px">${icon('star', 24)}</div><b>No certifications yet</b><p class="small">Add courses, competitions or awards to stand out. +10% to your profile.</p></div></div>
  </div><aside class="grid sticky">
    <div class="card"><div class="flex">${ringHTML(score, 92)}<div><h3>Profile strength</h3><div class="muted small">${score}% complete</div></div></div><div class="divider"></div>
      ${profileItems().map(([t, w, ok]) => `<div class="flex between" style="padding:7px 0"><span class="flex small" style="${ok ? '' : 'color:var(--muted)'}"><span style="color:${ok ? 'var(--green)' : 'var(--border)'}">${icon(ok ? 'check' : 'plus', 18)}</span>${t}</span><span class="xs muted">${w}%</span></div>`).join('')}</div>
    <div class="card"><div class="card-title"><h3>CV / Resume</h3><span class="badge b-verified">PDF</span></div>
      <div class="flex" style="padding:12px;border:1px solid var(--border);border-radius:14px"><span style="color:var(--brand)">${icon('file', 26)}</span><div class="grow"><b class="small" id="cvn">${student.cv.name}</b><div class="muted xs" id="cvs">${student.cv.size} · updated ${student.cv.updated}</div></div><button class="icon-btn" aria-label="Download">${icon('download', 16)}</button></div>
      <div class="drop mt" id="drop"><div class="em-ic">${icon('upload', 24)}</div><b class="small">Drop a new PDF or click to upload</b><div class="muted xs">PDF only · max 2 MB</div><input type="file" id="file" accept="application/pdf" hidden></div></div>
  </aside></div>`, after() {
  const sk = document.getElementById('sk');
  const draw = () => { sk.innerHTML = skills.map((s, i) => `<span class="tag">${s}<button data-i="${i}" aria-label="Remove ${s}">${icon('x', 12)}</button></span>`).join('') + '<input placeholder="Add skill…" id="ski">'; const i = document.getElementById('ski'); i.focus(); i.onkeydown = (e) => { if (e.key === 'Enter' && i.value.trim()) { e.preventDefault(); if (!skills.some((s) => s.toLowerCase() === i.value.trim().toLowerCase())) skills.push(i.value.trim()); draw(); } if (e.key === 'Backspace' && !i.value) { skills.pop(); draw(); } }; };
  sk.onclick = (e) => { const b = e.target.closest('button[data-i]'); if (b) { skills.splice(+b.dataset.i, 1); draw(); } };
  draw(); document.getElementById('ski').blur();
  const drop = document.getElementById('drop'), file = document.getElementById('file');
  const take = (f) => {
    if (!f) return;
    if (f.type !== 'application/pdf') return toast('Only PDF files are allowed', 'err');
    if (f.size > 2 * 1024 * 1024) return toast('File is larger than 2 MB', 'err');
    // UI phase: upload to the private Supabase "cvs" bucket here.
    document.getElementById('cvn').textContent = f.name; document.getElementById('cvs').textContent = `${Math.round(f.size / 1024)} KB · just now`; toast('CV uploaded');
  };
  drop.onclick = () => file.click(); file.onchange = () => take(file.files[0]);
  ['dragover', 'dragenter'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (e) => take(e.dataTransfer.files[0]));
  document.getElementById('save').onclick = () => toast('Profile saved');
  document.getElementById('addp').onclick = document.getElementById('addc').onclick = () => toast('Add form opens here in the next build');
} });
