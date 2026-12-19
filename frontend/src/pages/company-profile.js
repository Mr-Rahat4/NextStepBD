import { mountApp, icon, toast, pill } from '../js/components.js';
import { company, divisions, companyTypes } from '../js/data.js';

const opt = (a, v) => a.map((x) => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('');
mountApp({ role: 'company', active: 'profile', title: 'Company profile', html: `
  <div class="card flex wrap" style="gap:22px"><div class="logo-tile lg" style="background:${company.grad}">${company.name[0]}</div>
    <div style="flex:1;min-width:220px"><h2 style="font-size:1.5rem">${company.name} <span class="verified">${icon('shield', 22)}</span></h2><div class="muted">${company.type} · ${company.city}</div><div class="chips mt">${pill('verified')}<span class="chip">${company.size}</span><span class="chip">Founded ${company.founded}</span></div></div>
    <button class="btn btn-outline">${icon('upload', 18)} Change logo</button></div>
  <div class="two-col"><div class="card"><div class="card-title"><h3>Company details</h3></div><form class="form-grid" id="f">
    <div class="field span2"><label>Company name</label><input class="input" value="${company.name}"></div>
    <div class="field"><label>Type</label><select class="select">${opt(companyTypes, company.type)}</select></div><div class="field"><label>Head office</label><select class="select">${opt(divisions, company.city)}</select></div>
    <div class="field"><label>Website</label><input class="input" value="${company.website}"></div><div class="field"><label>Company size</label><input class="input" value="${company.size}"></div>
    <div class="field span2"><label>About</label><textarea class="textarea">${company.about}</textarea></div>
    <div class="span2 flex" style="justify-content:flex-end"><button class="btn btn-primary">Save changes</button></div></form></div>
  <aside class="card"><div class="card-title"><h3>Verification</h3>${pill('verified')}</div><div class="timeline">
    <div class="tl done"><b class="small">Documents submitted</b><div class="muted xs">Trade licence, TIN</div></div><div class="tl done"><b class="small">Reviewed by admin</b><div class="muted xs">Details checked</div></div><div class="tl done"><b class="small">Verified badge granted</b><div class="muted xs">Shown on all your postings</div></div></div></aside></div>`, after() {
  document.getElementById('f').onsubmit = (e) => { e.preventDefault(); toast('Company profile saved'); };
} });
