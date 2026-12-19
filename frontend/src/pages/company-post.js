import { mountApp, icon, toast } from '../js/components.js';
import { divisions, daysFromNow, company } from '../js/data.js';

const opt = (a) => a.map((x) => `<option>${x}</option>`).join('');
const tags = [];

mountApp({ role: 'company', active: 'post', title: 'Post an opportunity', html: `
  <div class="two-col"><form class="grid" id="f" novalidate>
    <div class="card"><div class="card-title"><h3>Basics</h3></div><div class="form-grid">
      <div class="field span2"><label for="t">Title</label><input class="input" id="t" placeholder="e.g. Frontend Developer Intern"></div>
      <div class="field"><label>Type</label><div class="seg" id="kind"><button type="button" class="on" data-v="Internship">Internship</button><button type="button" data-v="Job">Entry-level job</button></div></div>
      <div class="field"><label>Work mode</label><div class="seg" id="mode"><button type="button" class="on" data-v="Onsite">Onsite</button><button type="button" data-v="Hybrid">Hybrid</button><button type="button" data-v="Remote">Remote</button></div></div>
      <div class="field"><label for="c">Location</label><select class="select" id="c">${opt(divisions)}</select></div>
      <div class="field"><label for="o">Openings</label><input class="input" id="o" type="number" min="1" value="2"></div></div></div>
    <div class="card"><div class="card-title"><h3>Pay and deadline</h3><label class="check"><input type="checkbox" id="unpaid"> Unpaid</label></div><div class="form-grid" id="pay">
      <div class="field"><label for="min">Minimum (BDT / month)</label><input class="input" id="min" type="number" min="0" step="500" value="8000"></div>
      <div class="field"><label for="max">Maximum (BDT / month)</label><input class="input" id="max" type="number" min="0" step="500" value="12000"></div>
      <div class="field span2"><label for="dl">Application deadline</label><input class="input" id="dl" type="date" min="${daysFromNow(1)}" value="${daysFromNow(21)}"></div></div></div>
    <div class="card"><div class="card-title"><h3>Details</h3></div><div class="form-grid">
      <div class="field span2"><label for="d">Description</label><textarea class="textarea" id="d" placeholder="What will the intern or graduate work on?"></textarea></div>
      <div class="field span2"><label for="r">Requirements and eligibility</label><textarea class="textarea" id="r" placeholder="Degree level, year, minimum CGPA, tools…"></textarea></div>
      <div class="field span2"><label>Required skills <span class="muted">(the first three count as must-have for matching)</span></label><div class="skill-input" id="sk"></div></div></div></div>
    <div class="flex wrap" style="justify-content:flex-end"><button type="button" class="btn btn-outline" id="draft">Save as draft</button><button class="btn btn-primary btn-lg">${icon('send', 18)} Submit for review</button></div>
  </form>
  <aside class="sticky"><div class="preview-tag">Live preview</div><div class="opp-card" id="pv"></div>
    <div class="notice mt">${icon('shield', 20)}<span>Every posting is reviewed by an admin before students can see it. Reviews usually take less than a day.</span></div></aside></div>`, after() {
  const v = { kind: 'Internship', mode: 'Onsite' };
  const $ = (id) => document.getElementById(id);
  const pv = () => {
    const unpaid = $('unpaid').checked, mn = +$('min').value, mx = +$('max').value;
    $('pv').innerHTML = `<div class="opp-top"><div class="logo-tile" style="background:${company.grad}">${company.name[0]}</div><div class="opp-head"><span class="opp-title">${$('t').value || 'Opportunity title'}</span><div class="muted small">${company.name}</div></div></div>
      <div class="chips"><span class="chip">${icon('pin', 13)}${$('c').value}</span><span class="chip">${v.mode}</span><span class="chip chip-brand">${v.kind}</span></div>
      <div class="opp-skills">${tags.slice(0, 5).map((s) => `<span class="tag">${s}</span>`).join('') || '<span class="tag">Add skills…</span>'}</div>
      <div class="opp-foot"><div><div class="strong">${unpaid ? 'Unpaid' : `৳${mn.toLocaleString('en-US')}${mx !== mn ? ` – ${mx.toLocaleString('en-US')}` : ''} /mo`}</div><div class="muted xs">Apply by ${$('dl').value || '—'}</div></div><span class="badge b-pending">Preview</span></div>`;
  };
  const drawSk = () => { $('sk').innerHTML = tags.map((s, i) => `<span class="tag">${s}<button type="button" data-i="${i}" aria-label="Remove">${icon('x', 12)}</button></span>`).join('') + '<input id="ski" placeholder="Type a skill, press Enter">'; const i = $('ski'); i.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); if (i.value.trim()) { tags.push(i.value.trim()); drawSk(); $('ski').focus(); pv(); } } }; };
  $('sk').onclick = (e) => { const b = e.target.closest('button[data-i]'); if (b) { tags.splice(+b.dataset.i, 1); drawSk(); pv(); } };
  ['kind', 'mode'].forEach((k) => ($(k).onclick = (e) => { const b = e.target.closest('button'); if (!b) return; v[k] = b.dataset.v; $(k).querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); pv(); }));
  $('f').addEventListener('input', () => { $('pay').style.opacity = $('unpaid').checked ? 0.4 : 1; pv(); });
  $('draft').onclick = () => toast('Draft saved');
  $('f').onsubmit = (e) => {
    e.preventDefault();
    if (!$('t').value.trim() || !$('d').value.trim()) return toast('Add a title and description first', 'err');
    if (tags.length < 1) return toast('Add at least one required skill', 'err');
    if (!$('unpaid').checked && +$('max').value < +$('min').value) return toast('Maximum pay cannot be below minimum', 'err');
    // UI phase: POST /api/opportunities (status = pending_review) goes here.
    toast('Submitted for admin review'); setTimeout(() => (location.href = '/company/dashboard.html'), 1200);
  };
  drawSk(); pv();
} });
