import { initGlobal, icon, toast } from '../js/components.js';
import { universities, companyTypes, divisions } from '../js/data.js';

let role = new URLSearchParams(location.search).get('role') === 'company' ? 'company' : 'student';
const opt = (a) => a.map((x) => `<option>${x}</option>`).join('');
const fld = (id, label, ph, type = 'text', ic = 'user', span = '') => `<div class="field ${span}"><label for="${id}">${label}</label><div class="iwrap">${icon(ic, 18)}<input class="input" id="${id}" type="${type}" placeholder="${ph}"></div><span class="err" data-for="${id}"></span></div>`;
const sel = (id, label, options, span = '') => `<div class="field ${span}"><label for="${id}">${label}</label><select class="select" id="${id}"><option value="">Select…</option>${opt(options)}</select><span class="err" data-for="${id}"></span></div>`;

const fields = () => role === 'student'
  ? `${fld('name', 'Full name', 'Nabila Ahmed')}${fld('email', 'Email', 'you@example.com', 'email', 'mail')}${sel('uni', 'University', universities, 'span2')}${fld('dept', 'Department', 'e.g. Computer Science and Engineering', 'text', 'grad')}${sel('city', 'Home division', divisions)}`
  : `${fld('name', 'Company name', 'Nexa Tech Ltd', 'text', 'building')}${fld('contact', 'Contact person', 'Full name')}${sel('ctype', 'Company type', companyTypes)}${sel('city', 'Head office division', divisions)}${fld('email', 'Work email', 'hr@company.com', 'email', 'mail', 'span2')}`;

function render() {
  document.getElementById('root').innerHTML = `<div class="auth">
  <aside class="auth-side"><a class="logo" href="/"><span class="logo-mark">N</span><span>NextStep<b>BD</b></span></a>
    <div><h2>${role === 'student' ? 'Start your career journey today.' : 'Find your next interns and graduates.'}</h2>
      <ul>${(role === 'student' ? ['Free forever for students', 'One CV, unlimited applications', 'Matches based on your skills'] : ['Reach students across all divisions', 'Admin-verified company badge', 'Shortlist and schedule interviews']).map((t) => `<li>${icon('check', 14)}${t}</li>`).join('')}</ul></div>
    <span class="small" style="opacity:.8">Internships and first jobs for Bangladeshi students</span></aside>
  <main class="auth-main"><form class="auth-box" id="f" style="width:min(520px,100%)" novalidate>
    <div><h1>Create your account</h1><p class="muted">Already registered? <a href="/login.html" style="color:var(--brand);font-weight:600">Log in</a></p></div>
    <div class="seg" id="seg"><button type="button" data-r="student" class="${role === 'student' ? 'on' : ''}">${icon('grad', 16)}I am a student</button><button type="button" data-r="company" class="${role === 'company' ? 'on' : ''}">${icon('building', 16)}I am hiring</button></div>
    <div class="form-grid">${fields()}
      <div class="field span2"><label for="pw">Password</label><div class="iwrap">${icon('lock', 18)}<input class="input" id="pw" type="password" placeholder="At least 8 characters" autocomplete="new-password"></div>
        <div class="strength" id="str"><i></i><i></i><i></i><i></i></div><span class="xs muted" id="strt">Use 8+ characters with letters, numbers and a symbol.</span><span class="err" data-for="pw"></span></div></div>
    ${role === 'company' ? `<div class="notice">${icon('shield', 20)}<span>Your company is reviewed by an admin before you can publish postings.</span></div>` : ''}
    <label class="check"><input type="checkbox" id="terms"> I agree to the Terms and Privacy Policy</label><span class="err" data-for="terms"></span>
    <button class="btn btn-primary btn-lg btn-block">Create account</button></form></main></div>`;
  initGlobal();
  document.getElementById('seg').onclick = (e) => { const b = e.target.closest('button'); if (b) { role = b.dataset.r; render(); } };
  document.getElementById('pw').oninput = (e) => {
    const v = e.target.value; const sc = [v.length >= 8, /[A-Z]|[a-z]/.test(v) && /\d/.test(v), /[^A-Za-z0-9]/.test(v), v.length >= 12].filter(Boolean).length;
    const col = ['#ef4444', '#f59e0b', '#10b981', '#10b981'][Math.max(sc - 1, 0)];
    document.querySelectorAll('#str i').forEach((i, k) => (i.style.background = k < sc ? col : ''));
    document.getElementById('strt').textContent = ['Use 8+ characters with letters, numbers and a symbol.', 'Weak', 'Fair', 'Good', 'Strong'][sc];
  };
  document.getElementById('f').onsubmit = (e) => {
    e.preventDefault(); let bad = false;
    const need = (id, ok, msg) => { const s = document.querySelector(`[data-for="${id}"]`); if (s) s.textContent = ok ? '' : msg; if (!ok) bad = true; };
    document.querySelectorAll('.form-grid input,.form-grid select').forEach((el) => { if (el.id !== 'pw' && el.id !== 'email') need(el.id, !!el.value.trim(), 'Required'); });
    need('email', /^\S+@\S+\.\S+$/.test(document.getElementById('email').value), 'Enter a valid email');
    need('pw', document.getElementById('pw').value.length >= 8, 'At least 8 characters');
    need('terms', document.getElementById('terms').checked, 'Please accept to continue');
    if (bad) return toast('Please fix the highlighted fields', 'err');
    // UI phase: Supabase Auth signUp + profile insert goes here.
    toast('Account created. Redirecting to login…'); setTimeout(() => (location.href = `/login.html?role=${role}`), 1100);
  };
}
render();
