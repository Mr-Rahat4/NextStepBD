import { publicNav, footer, initGlobal, oppCard, icon, emptyState, skeletons } from '../js/components.js';
import { opportunities, divisions, matchScore } from '../js/data.js';

const params = new URLSearchParams(location.search);
const st = { q: params.get('q') || '', kind: params.get('kind') || 'All', cities: new Set(divisions.includes(params.get('city')) ? [params.get('city')] : []), modes: new Set(params.get('city') === 'Remote' ? ['Remote'] : []), minPay: 0, sort: 'match', page: 1 };
const PER = 6;
const cnt = (k, v) => opportunities.filter((o) => o[k] === v).length;

document.getElementById('root').innerHTML = `${publicNav('opp')}
<main class="container"><div class="page-head"><h1>Find your <span class="grad-text">next opportunity</span></h1><p class="muted">Internships and entry-level jobs from companies across Bangladesh.</p></div>
  <div class="search-big"><div class="iwrap">${icon('search', 20)}<input class="input" id="q" placeholder="Search by title, company or skill" value="${st.q}"></div><button class="btn btn-outline" id="fbtn" style="display:none">${icon('filter', 18)} Filters</button></div>
  <div class="browse">
    <aside class="card filters" id="filters">
      <div class="flex between"><b>Filters</b><button class="btn btn-sm btn-ghost" id="clear">Clear all</button></div>
      <div><h4>Type</h4>${['All', 'Internship', 'Job'].map((k) => `<label class="check"><input type="radio" name="kind" value="${k}" ${st.kind === k ? 'checked' : ''}> ${k === 'All' ? 'All types' : k === 'Job' ? 'Entry-level job' : 'Internship'}</label>`).join('')}</div>
      <div><h4>Location</h4>${divisions.map((d) => `<label class="check"><input type="checkbox" data-city="${d}" ${st.cities.has(d) ? 'checked' : ''}> ${d}<span class="count">${cnt('city', d)}</span></label>`).join('')}</div>
      <div><h4>Work mode</h4>${['Onsite', 'Hybrid', 'Remote'].map((m) => `<label class="check"><input type="checkbox" data-mode="${m}" ${st.modes.has(m) ? 'checked' : ''}> ${m}<span class="count">${cnt('mode', m)}</span></label>`).join('')}</div>
      <div><h4>Minimum pay (BDT / month)</h4><input class="range" id="pay" type="range" min="0" max="30000" step="1000" value="0"><div class="flex between small"><span class="muted">Any</span><b id="payv">৳0+</b></div></div>
    </aside>
    <section><div class="toolbar"><span class="muted" id="count"></span>
      <div class="flex"><span class="small muted">Sort by</span><select class="select" id="sort" style="width:auto;padding:8px 12px"><option value="match">Best match</option><option value="new">Newest</option><option value="deadline">Deadline soon</option><option value="pay">Highest pay</option></select></div></div>
      <div class="cards-grid two" id="list"></div><div class="pager" id="pager"></div></section>
  </div></main>${footer()}`;
initGlobal();

const $ = (id) => document.getElementById(id);
const filtered = () => {
  const q = st.q.toLowerCase();
  let r = opportunities.filter((o) =>
    (!q || [o.title, o.company, o.category, ...o.skills].join(' ').toLowerCase().includes(q)) &&
    (st.kind === 'All' || o.kind === st.kind) && (!st.cities.size || st.cities.has(o.city)) && (!st.modes.size || st.modes.has(o.mode)) && o.stipendMax >= st.minPay);
  const by = { match: (a, b) => matchScore(b) - matchScore(a), new: (a, b) => a.postedDaysAgo - b.postedDaysAgo, deadline: (a, b) => new Date(a.deadline) - new Date(b.deadline), pay: (a, b) => b.stipendMax - a.stipendMax }[st.sort];
  return r.sort(by);
};

function draw(loading = false) {
  const list = $('list');
  if (loading) { list.innerHTML = skeletons(PER); $('pager').innerHTML = ''; return; }
  const r = filtered(), pages = Math.max(1, Math.ceil(r.length / PER)); st.page = Math.min(st.page, pages);
  $('count').innerHTML = `<b style="color:var(--text)">${r.length}</b> ${r.length === 1 ? 'opportunity' : 'opportunities'} found`;
  list.innerHTML = r.length ? r.slice((st.page - 1) * PER, st.page * PER).map(oppCard).join('') : `<div style="grid-column:1/-1">${emptyState('search', 'No opportunities match', 'Try removing a filter or searching a different skill.', '<button class="btn btn-primary" id="reset">Reset filters</button>')}</div>`;
  $('pager').innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button class="${i + 1 === st.page ? 'on' : ''}" data-p="${i + 1}">${i + 1}</button>`).join('') : '';
  $('reset')?.addEventListener('click', reset); window.__reveal();
}
function refresh() { st.page = 1; draw(true); clearTimeout(refresh.t); refresh.t = setTimeout(() => draw(), 380); }
function reset() { Object.assign(st, { q: '', kind: 'All', minPay: 0, sort: 'match', page: 1 }); st.cities.clear(); st.modes.clear(); $('q').value = ''; $('pay').value = 0; $('payv').textContent = '৳0+'; $('sort').value = 'match'; document.querySelectorAll('#filters input').forEach((i) => { i.checked = i.type === 'radio' ? i.value === 'All' : false; }); refresh(); }

$('q').oninput = (e) => { st.q = e.target.value; refresh(); };
$('sort').onchange = (e) => { st.sort = e.target.value; draw(); };
$('pay').oninput = (e) => { st.minPay = +e.target.value; $('payv').textContent = `৳${st.minPay.toLocaleString('en-US')}+`; refresh(); };
$('clear').onclick = reset;
$('pager').onclick = (e) => { const b = e.target.closest('[data-p]'); if (b) { st.page = +b.dataset.p; draw(); scrollTo({ top: 200, behavior: 'smooth' }); } };
$('filters').onchange = (e) => {
  const t = e.target;
  if (t.name === 'kind') st.kind = t.value;
  if (t.dataset.city) t.checked ? st.cities.add(t.dataset.city) : st.cities.delete(t.dataset.city);
  if (t.dataset.mode) t.checked ? st.modes.add(t.dataset.mode) : st.modes.delete(t.dataset.mode);
  refresh();
};
const fb = $('fbtn'); const mq = matchMedia('(max-width:960px)');
const sync = () => (fb.style.display = mq.matches ? 'inline-flex' : 'none'); sync(); mq.onchange = sync;
fb.onclick = () => $('filters').classList.toggle('open');
refresh();
