import { publicNav, footer, initGlobal, oppCard, icon } from '../js/components.js';
import { opportunities, divisions } from '../js/data.js';

const cityCount = (c) => opportunities.filter((o) => o.city === c).length;
const remote = opportunities.filter((o) => o.mode === 'Remote').length;
const cityGrads = ['#4f46e5,#7c3aed', '#0ea5e9,#6366f1', '#10b981,#0ea5e9', '#f59e0b,#ef4444', '#ec4899,#8b5cf6', '#14b8a6,#22c55e'];
const cities = [['Dhaka', cityCount('Dhaka')], ['Chattogram', cityCount('Chattogram')], ['Sylhet', cityCount('Sylhet')], ['Rajshahi', cityCount('Rajshahi')], ['Khulna', cityCount('Khulna')], ['Remote', remote]];

const feat = (cls, ic, t, p, span) => `<div class="card card-hover reveal ${span}"><div class="feat-ic ${cls}">${icon(ic, 24)}</div><h3>${t}</h3><p>${p}</p></div>`;

document.getElementById('root').innerHTML = `${publicNav()}
<main>
<section class="hero"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
  <div class="container hero-grid">
    <div class="hero-copy">
      <span class="pill">${icon('sparkles', 16)} Built for students and fresh graduates in Bangladesh</span>
      <h1>Your career route <span class="grad-text">starts here.</span></h1>
      <p class="lead">Discover internships and entry-level jobs across Bangladesh, apply with one saved CV, and see exactly where every application stands.</p>
      <form class="hero-search" action="/opportunities.html">
        <label class="hs-field">${icon('search', 20)}<input name="q" placeholder="Role, skill or company" aria-label="Search"></label>
        <label class="hs-field">${icon('pin', 20)}<select name="city" aria-label="Location"><option value="">All Bangladesh</option>${divisions.map((d) => `<option>${d}</option>`).join('')}<option value="Remote">Remote</option></select></label>
        <button class="btn btn-primary btn-lg">Search</button>
      </form>
      <div class="quick">Popular: <a class="chip" href="/opportunities.html?kind=Internship">Internships</a><a class="chip" href="/opportunities.html?kind=Job">Fresher jobs</a><a class="chip" href="/opportunities.html?city=Remote">Remote</a><a class="chip" href="/opportunities.html?q=Python">Python</a></div>
      <div class="trust"><span>${icon('check', 18)}Free for students</span><span>${icon('check', 18)}Pay shown in BDT</span><span>${icon('check', 18)}Verified companies</span></div>
    </div>
    <div class="hero-visual" aria-hidden="true">
      <div class="glass fl fl-1"><div class="flex"><div class="logo-tile" style="background:linear-gradient(135deg,#06b6d4,#3b82f6)">N</div><div><b>Frontend Developer Intern</b><div class="muted small">Nexa Tech Ltd · Dhaka</div></div></div>
        <div class="chips mt"><span class="chip">Hybrid</span><span class="chip chip-brand">Internship</span><span class="chip">৳8k–12k</span></div>
        <div class="flex between mt"><span class="small muted">Match with your skills</span><b style="color:var(--green)">92%</b></div><div class="progress mt" style="margin-top:8px"><i style="width:92%"></i></div></div>
      <div class="glass fl fl-2"><div class="small muted">Application status</div><b>Shortlisted</b><div class="mini-steps"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></div><div class="xs muted mt" style="margin-top:8px">Next: interview scheduling</div></div>
      <div class="glass fl fl-3"><div class="flex"><span class="badge b-interview" style="padding:10px;border-radius:12px">${icon('calendar', 18)}</span><div><b class="small">Interview scheduled</b><div class="muted xs">Tuesday · 11:00 AM · Online</div></div></div></div>
      <div class="glass fl fl-4"><div class="flex" style="gap:8px"><span style="color:var(--blue)">${icon('shield', 20)}</span><b class="small">Verified company</b></div></div>
    </div>
  </div></section>

<section class="section" id="how"><div class="container"><div class="section-head reveal"><span class="eyebrow">How it works</span><h2>From profile to offer in three steps</h2><p>No more scattered Facebook posts and lost emails. One place for your whole internship search.</p></div>
  <div class="steps"><div class="card step card-hover reveal"><h3>Build your profile</h3><p>Add your university, skills, projects and a PDF CV. A completeness score shows what to add next.</p></div>
  <div class="card step card-hover reveal"><h3>Find the right fit</h3><p>Filter by city, work mode and stipend. Every listing shows how well it matches your skills.</p></div>
  <div class="card step card-hover reveal"><h3>Apply and track</h3><p>Apply in one click and follow each application from submitted to selected, with a notification at every change.</p></div></div></div></section>

<section class="section" id="features" style="background:var(--surface);border-block:1px solid var(--border)"><div class="container"><div class="section-head reveal"><span class="eyebrow">Features</span><h2>Everything a fresher needs, nothing they do not</h2></div>
  <div class="bento">
    ${feat('', 'sparkles', 'Skill-based matching', 'Each posting shows a match score and the exact skills you are missing, so you know what to learn next.', 'c4')}
    ${feat('g', 'chart', 'Profile completeness', 'A clear progress bar tells you what recruiters want to see.', 'c2')}
    ${feat('a', 'send', 'Application tracking', 'Applied, under review, shortlisted, interview, selected. Always visible.', 'c2')}
    ${feat('p', 'file', 'CV manager', 'Upload a PDF once and reuse it for every application.', 'c2')}
    ${feat('b', 'clock', 'Deadline reminders', 'Get a nudge before bookmarked opportunities close.', 'c2')}
    ${feat('g', 'shield', 'Verified companies', 'Admins review every company and posting before it goes live.', 'c3')}
    ${feat('', 'wallet', 'Made for Bangladesh', 'Pay in BDT, filter by division, and choose onsite, remote or hybrid. Public and private university students are both welcome.', 'c3')}
  </div></div></section>

<section class="section"><div class="container"><div class="section-head reveal"><span class="eyebrow">Explore</span><h2>Opportunities across Bangladesh</h2></div>
  <div class="city-grid">${cities.map(([c, n], i) => `<a class="city reveal" style="background:linear-gradient(135deg,${cityGrads[i]})" href="/opportunities.html?city=${c}"><b>${c}</b><span>${n} open ${n === 1 ? 'role' : 'roles'}</span></a>`).join('')}</div></div></section>

<section class="section" style="padding-top:0"><div class="container"><div class="flex between wrap mb"><div><span class="eyebrow">Fresh listings</span><h2>Featured opportunities</h2></div><a class="btn btn-outline" href="/opportunities.html">View all ${icon('arrow', 18)}</a></div>
  <div class="cards-grid">${opportunities.slice(0, 6).map(oppCard).join('')}</div>
  <p class="muted xs center mt">Sample listings with fictional companies, shown for the interface preview.</p></div></section>

<section class="section" id="companies" style="padding-top:20px"><div class="container"><div class="cta-band reveal">
  <div><h2>Hiring interns or fresh graduates?</h2><p>Publish a posting, review matched candidates, download CVs, shortlist and schedule interviews, all from one dashboard.</p>
    <a class="btn btn-light btn-lg" href="/register.html?role=company">Register your company ${icon('arrow', 18)}</a></div>
  <ul><li>${icon('check', 14)}Admin-verified company badge</li><li>${icon('check', 14)}Candidates ranked by skill match</li><li>${icon('check', 14)}Shortlist, interview, select in one flow</li></ul></div></div></section>
</main>${footer()}`;
initGlobal();
