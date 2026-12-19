import { initGlobal, icon, toast } from '../js/components.js';

const role0 = new URLSearchParams(location.search).get('role') || 'student';
const dest = { student: '/student/dashboard.html', company: '/company/dashboard.html', admin: '/admin/dashboard.html' };

document.getElementById('root').innerHTML = `<div class="auth">
  <aside class="auth-side"><a class="logo" href="/"><span class="logo-mark">N</span><span>NextStep<b>BD</b></span></a>
    <div><h2>Welcome back. Your next step is waiting.</h2>
      <ul><li>${icon('check', 14)}Track every application in one place</li><li>${icon('check', 14)}See which roles match your skills</li><li>${icon('check', 14)}Get notified before deadlines</li></ul></div>
    <span class="small" style="opacity:.8">Internships and first jobs for Bangladeshi students</span></aside>
  <main class="auth-main"><form class="auth-box" id="f" novalidate>
    <div><h1>Log in</h1><p class="muted">New here? <a href="/register.html" style="color:var(--brand);font-weight:600">Create an account</a></p></div>
    <div class="seg" id="seg">${['student', 'company', 'admin'].map((r) => `<button type="button" data-r="${r}" class="${r === role0 ? 'on' : ''}">${icon(r === 'student' ? 'grad' : r === 'company' ? 'building' : 'shield', 16)}${r[0].toUpperCase() + r.slice(1)}</button>`).join('')}</div>
    <div class="field"><label for="em">Email</label><div class="iwrap">${icon('mail', 18)}<input class="input" id="em" type="email" placeholder="you@example.com" autocomplete="email"></div><span class="err" id="e1"></span></div>
    <div class="field"><label for="pw">Password</label><div class="iwrap">${icon('lock', 18)}<input class="input" id="pw" type="password" placeholder="Your password" autocomplete="current-password"><button type="button" class="toggle-pw" aria-label="Show password">${icon('eye', 18)}</button></div><span class="err" id="e2"></span></div>
    <div class="flex between"><label class="check"><input type="checkbox" checked> Remember me</label><a href="#" id="forgot" style="color:var(--brand);font-weight:600;font-size:.88rem">Forgot password?</a></div>
    <button class="btn btn-primary btn-lg btn-block" id="go">Log in</button>
    <p class="muted xs center">By continuing you agree to the Terms and Privacy Policy.</p>
  </form></main></div>`;
initGlobal();

let role = role0;
document.getElementById('seg').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; role = b.dataset.r; document.querySelectorAll('#seg button').forEach((x) => x.classList.toggle('on', x === b)); };
document.querySelector('.toggle-pw').onclick = () => { const i = document.getElementById('pw'); i.type = i.type === 'password' ? 'text' : 'password'; };
document.getElementById('forgot').onclick = (e) => { e.preventDefault(); toast('Password reset email will be wired to Supabase Auth'); };
document.getElementById('f').onsubmit = (e) => {
  e.preventDefault();
  const em = document.getElementById('em').value.trim(), pw = document.getElementById('pw').value;
  document.getElementById('e1').textContent = /^\S+@\S+\.\S+$/.test(em) ? '' : 'Enter a valid email address';
  document.getElementById('e2').textContent = pw.length >= 8 ? '' : 'Password must be at least 8 characters';
  if (document.querySelector('.err:not(:empty)')) return;
  const b = document.getElementById('go'); b.disabled = true; b.textContent = 'Signing in…';
  // UI phase: real sign-in (Supabase Auth) replaces this redirect.
  localStorage.setItem('nsb_role', role);
  setTimeout(() => (location.href = dest[role]), 700);
};
