// ============================================================
// MOCK DATA (UI phase only). Company names are fictional.
// Every export here is replaced by an API / Supabase call when
// the backend is connected; the page code only needs the same shape.
// ============================================================

export const divisions = ['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'];

export const universities = [
  'University of Dhaka', 'BUET', 'Shahjalal University of Science and Technology', 'Chittagong University of Engineering and Technology',
  'Rajshahi University of Engineering and Technology', 'Khulna University of Engineering and Technology', 'Jahangirnagar University',
  'University of Chittagong', 'University of Rajshahi', 'Leading University', 'North South University', 'BRAC University',
  'Independent University, Bangladesh', 'American International University-Bangladesh', 'Daffodil International University',
  'East West University', 'Metropolitan University, Sylhet', 'Other',
];

export const companyTypes = ['Local company', 'Startup', 'NGO', 'Bank / Financial', 'IT / Software', 'Multinational'];

const today = () => new Date();
export const daysFromNow = (n) => { const d = today(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const grads = [
  'linear-gradient(135deg,#6366f1,#8b5cf6)', 'linear-gradient(135deg,#06b6d4,#3b82f6)', 'linear-gradient(135deg,#10b981,#06b6d4)',
  'linear-gradient(135deg,#f59e0b,#ef4444)', 'linear-gradient(135deg,#ec4899,#8b5cf6)', 'linear-gradient(135deg,#14b8a6,#22c55e)',
];

const O = (id, title, company, type, kind, city, mode, min, max, dl, posted, skills, category, openings, about) => ({
  id, title, company, companyType: type, kind, city, mode, stipendMin: min, stipendMax: max, deadline: daysFromNow(dl), postedDaysAgo: posted,
  skills, category, openings, verified: id !== 8, grad: grads[id % grads.length], about,
  responsibilities: [
    'Work with the team on real tasks from day one and learn through mentoring.',
    'Document your work and share progress in weekly check-ins.',
    'Contribute ideas, test features and help improve existing processes.',
    'Collaborate with colleagues across departments.',
  ],
  requirements: [
    'Currently enrolled in or recently graduated from a recognised university in Bangladesh.',
    `Working knowledge of ${skills.slice(0, 3).join(', ')}.`,
    'Good communication skills in Bangla and English.',
    'Willingness to learn, meet deadlines and take feedback.',
  ],
});

export const opportunities = [
  O(1, 'Frontend Developer Intern', 'Nexa Tech Ltd', 'IT / Software', 'Internship', 'Dhaka', 'Hybrid', 8000, 12000, 12, 1, ['HTML', 'CSS', 'JavaScript', 'React', 'Git'], 'Software', 3, 'Nexa Tech builds web products for local retail and logistics clients. Interns join a product squad and ship real interface work.'),
  O(2, 'Junior Data Analyst', 'Meghna Analytics', 'Local company', 'Job', 'Chattogram', 'Onsite', 25000, 35000, 20, 3, ['Python', 'SQL', 'Excel', 'Power BI'], 'Data', 2, 'Meghna Analytics turns operational data into dashboards for manufacturers and exporters.'),
  O(3, 'Backend Developer Intern (Node.js)', 'Padma Digital', 'Startup', 'Internship', 'Dhaka', 'Remote', 10000, 15000, 9, 2, ['Node.js', 'Express', 'PostgreSQL', 'REST API', 'Git'], 'Software', 2, 'Padma Digital is an early-stage startup building payment tools for small merchants.'),
  O(4, 'Management Trainee Officer', 'Surma Trust Bank', 'Bank / Financial', 'Job', 'Dhaka', 'Onsite', 30000, 40000, 27, 5, ['Communication', 'Excel', 'Accounting', 'Report Writing'], 'Banking', 10, 'A structured 12-month trainee programme with rotations across retail, SME and operations.'),
  O(5, 'Programme Assistant', 'Shapla Foundation', 'NGO', 'Internship', 'Sylhet', 'Onsite', 6000, 6000, 15, 4, ['Report Writing', 'Communication', 'MS Office', 'Field Work'], 'NGO', 2, 'Shapla Foundation runs education and livelihood projects in the north-east of Bangladesh.'),
  O(6, 'UI/UX Design Intern', 'Lotus Studio', 'Startup', 'Internship', 'Dhaka', 'Remote', 7000, 10000, 6, 1, ['Figma', 'UI Design', 'Prototyping', 'User Research'], 'Design', 2, 'Lotus Studio is a small product design studio working with startups across South Asia.'),
  O(7, 'Software QA Engineer (Fresher)', 'Karnaphuli Soft', 'IT / Software', 'Job', 'Chattogram', 'Onsite', 22000, 30000, 18, 6, ['Testing', 'Selenium', 'SQL', 'Git'], 'Software', 3, 'Karnaphuli Soft delivers ERP and HR software to mid-sized companies.'),
  O(8, 'Digital Marketing Intern', 'Rupsha Commerce', 'Local company', 'Internship', 'Khulna', 'Hybrid', 5000, 8000, 11, 2, ['SEO', 'Social Media', 'Content Writing', 'Canva'], 'Marketing', 2, 'Rupsha Commerce sells seafood and agricultural products online across Bangladesh.'),
  O(9, 'Flutter Developer Intern', 'Teesta Apps', 'Startup', 'Internship', 'Rajshahi', 'Remote', 8000, 12000, 14, 3, ['Flutter', 'Dart', 'Firebase', 'Git'], 'Mobile', 2, 'Teesta Apps builds Android and iOS apps for education and health clients.'),
  O(10, 'Network Support Trainee', 'Surma Networks', 'Local company', 'Job', 'Sylhet', 'Onsite', 20000, 28000, 22, 7, ['Networking', 'Linux', 'Cisco', 'Troubleshooting'], 'Networking', 4, 'Surma Networks is a regional ISP looking for trainees to join its field and NOC teams.'),
  O(11, 'Machine Learning Intern', 'Brahmaputra AI Lab', 'Startup', 'Internship', 'Dhaka', 'Hybrid', 10000, 18000, 8, 2, ['Python', 'Machine Learning', 'Pandas', 'SQL', 'Git'], 'Data', 2, 'Brahmaputra AI Lab applies machine learning to Bangla text and agricultural data.'),
  O(12, 'HR and Admin Intern', 'Madhumati Group', 'Multinational', 'Internship', 'Dhaka', 'Onsite', 6000, 9000, 16, 4, ['Communication', 'MS Office', 'Recruitment', 'Report Writing'], 'HR', 3, 'Madhumati Group is a diversified business group with a large corporate HR team.'),
];

export const byId = (id) => opportunities.find((o) => o.id === Number(id));

// --- demo student used for matching and dashboards ---
export const student = {
  name: 'Nabila Ahmed', email: 'nabila.ahmed@example.com', university: 'Leading University', department: 'Computer Science and Engineering',
  year: '4th year', cgpa: '3.62', district: 'Sylhet', phone: '+880 1700-000000', headline: 'CSE student · Frontend & data enthusiast',
  skills: ['HTML', 'CSS', 'JavaScript', 'Git', 'Python', 'SQL', 'Figma', 'Communication', 'Excel'],
  cv: { name: 'Nabila_Ahmed_CV.pdf', size: '412 KB', updated: '3 days ago' },
};

// Rule-based match score: 0.6 required + 0.2 preferred + 0.1 location + 0.1 eligibility (see roadmap).
const has = (skills, s) => skills.map((x) => x.toLowerCase()).includes(s.toLowerCase());
export function matchScore(o, skills = student.skills) {
  const req = o.skills.slice(0, 3), pref = o.skills.slice(3);
  const R = req.filter((s) => has(skills, s)).length / req.length;
  const P = pref.length ? pref.filter((s) => has(skills, s)).length / pref.length : R;
  const L = o.mode === 'Remote' || o.city === student.district ? 1 : 0;
  return Math.round(100 * (0.6 * R + 0.2 * P + 0.1 * L + 0.1));
}
export const missingSkills = (o, skills = student.skills) => o.skills.filter((s) => !has(skills, s));
export const hasSkill = has;

export const money = (o) => (o.stipendMin === o.stipendMax ? `৳${o.stipendMin.toLocaleString('en-US')}` : `৳${o.stipendMin.toLocaleString('en-US')} – ${o.stipendMax.toLocaleString('en-US')}`) + (o.kind === 'Internship' ? ' /mo' : ' /mo');
export const daysLeft = (o) => Math.ceil((new Date(o.deadline) - new Date(new Date().toDateString())) / 864e5);
export const deadlineText = (o) => { const d = daysLeft(o); return d <= 0 ? 'Closed' : d === 1 ? 'Closes tomorrow' : d <= 7 ? `${d} days left` : `Apply by ${fmtDate(o.deadline)}`; };
export const fmtDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const ago = (n) => (n === 0 ? 'Today' : n === 1 ? 'Yesterday' : `${n} days ago`);
export const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

// --- student applications ---
export const STATUS = { applied: 'Applied', review: 'Under review', short: 'Shortlisted', interview: 'Interview', selected: 'Selected', rejected: 'Rejected', withdrawn: 'Withdrawn' };
export const myApplications = [
  { id: 101, oppId: 1, status: 'interview', applied: 9, interview: { when: 'Tue, 11:00 AM', mode: 'Google Meet', link: 'meet.example.com/abc-defg' }, events: [['Applied', 9], ['Under review', 6], ['Shortlisted', 4], ['Interview scheduled', 1]] },
  { id: 102, oppId: 3, status: 'short', applied: 6, events: [['Applied', 6], ['Under review', 4], ['Shortlisted', 2]] },
  { id: 103, oppId: 6, status: 'review', applied: 4, events: [['Applied', 4], ['Under review', 2]] },
  { id: 104, oppId: 2, status: 'applied', applied: 1, events: [['Applied', 1]] },
  { id: 105, oppId: 8, status: 'rejected', applied: 14, events: [['Applied', 14], ['Under review', 11], ['Rejected', 8]] },
  { id: 106, oppId: 11, status: 'selected', applied: 18, events: [['Applied', 18], ['Under review', 15], ['Shortlisted', 12], ['Interview', 9], ['Selected', 5]] },
];
export const savedIds = () => { try { return JSON.parse(localStorage.getItem('nsb_saved')) ?? [2, 4, 7, 9]; } catch { return [2, 4, 7, 9]; } };

export const studentNotifications = [
  { icon: 'calendar', tone: 'b-interview', text: 'Interview scheduled with Nexa Tech Ltd', sub: 'Tuesday, 11:00 AM on Google Meet', time: '1d' },
  { icon: 'check', tone: 'b-selected', text: 'You were selected by Brahmaputra AI Lab', sub: 'Check your email for the offer details', time: '5d' },
  { icon: 'clock', tone: 'b-pending', text: 'Deadline in 2 days: UI/UX Design Intern', sub: 'Lotus Studio · you bookmarked this', time: '2d' },
  { icon: 'sparkles', tone: 'b-short', text: '3 new internships match your skills', sub: 'Frontend, Data and Design roles', time: '3d' },
];

// --- company side ---
export const company = { name: 'Nexa Tech Ltd', type: 'IT / Software', city: 'Dhaka', website: 'nexatech.example.com', status: 'verified', grad: grads[1], about: 'Nexa Tech builds web products for local retail and logistics clients.', size: '11–50 employees', founded: '2019' };
export const companyPostings = [
  { id: 1, title: 'Frontend Developer Intern', kind: 'Internship', status: 'approved', applicants: 38, views: 612, deadline: daysFromNow(12) },
  { id: 21, title: 'QA Intern', kind: 'Internship', status: 'approved', applicants: 21, views: 340, deadline: daysFromNow(5) },
  { id: 22, title: 'Junior Backend Developer', kind: 'Job', status: 'pending', applicants: 0, views: 0, deadline: daysFromNow(30) },
  { id: 23, title: 'Content Writer Intern', kind: 'Internship', status: 'closed', applicants: 44, views: 801, deadline: daysFromNow(-6) },
];
export const applicants = [
  { id: 1, name: 'Tahmid Hasan', uni: 'Shahjalal University of Science and Technology', dept: 'CSE', cgpa: '3.71', match: 94, skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'], stage: 'applied', applied: 1 },
  { id: 2, name: 'Nabila Ahmed', uni: 'Leading University', dept: 'CSE', cgpa: '3.62', match: 88, skills: ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'], stage: 'interview', applied: 9 },
  { id: 3, name: 'Sadia Islam', uni: 'University of Dhaka', dept: 'CSE', cgpa: '3.55', match: 85, skills: ['HTML', 'CSS', 'JavaScript', 'React'], stage: 'short', applied: 3 },
  { id: 4, name: 'Imran Hossain', uni: 'BUET', dept: 'EEE', cgpa: '3.40', match: 72, skills: ['JavaScript', 'Git', 'Python'], stage: 'applied', applied: 2 },
  { id: 5, name: 'Farhana Akter', uni: 'North South University', dept: 'CSE', cgpa: '3.82', match: 91, skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'], stage: 'short', applied: 4 },
  { id: 6, name: 'Rakib Chowdhury', uni: 'BRAC University', dept: 'CSE', cgpa: '3.18', match: 64, skills: ['HTML', 'CSS', 'PHP'], stage: 'rejected', applied: 6 },
  { id: 7, name: 'Mim Sultana', uni: 'Jahangirnagar University', dept: 'CSE', cgpa: '3.66', match: 79, skills: ['HTML', 'CSS', 'JavaScript'], stage: 'applied', applied: 0 },
  { id: 8, name: 'Arif Rahman', uni: 'RUET', dept: 'CSE', cgpa: '3.49', match: 83, skills: ['JavaScript', 'React', 'Git', 'CSS'], stage: 'selected', applied: 8 },
];

// --- admin side ---
export const adminStats = { users: 1284, students: 1120, companies: 164, postings: 238, applications: 5612 };
export const weekly = [['Mon', 62], ['Tue', 88], ['Wed', 74], ['Thu', 120], ['Fri', 54], ['Sat', 96], ['Sun', 70]];
export const pendingCompanies = [
  { id: 1, name: 'Bakkhali Foods Ltd', type: 'Local company', city: 'Chattogram', contact: 'Mehedi Karim', email: 'hr@bakkhali.example.com', docs: 'Trade licence, TIN', submitted: 1 },
  { id: 2, name: 'Kirtankhola Software', type: 'IT / Software', city: 'Barishal', contact: 'Jannat Ara', email: 'jobs@kirtan.example.com', docs: 'Trade licence', submitted: 2 },
  { id: 3, name: 'Sundarban Relief Trust', type: 'NGO', city: 'Khulna', contact: 'Abdul Karim', email: 'office@sundarban.example.org', docs: 'NGO Bureau registration', submitted: 3 },
  { id: 4, name: 'Dhaleshwari Capital', type: 'Bank / Financial', city: 'Dhaka', contact: 'Rubina Yasmin', email: 'talent@dhaleshwari.example.com', docs: 'Trade licence, Bank letter', submitted: 3 },
];
export const pendingPostings = [
  { id: 31, title: 'Data Entry Operator (Earn ৳50,000 from home!)', company: 'Bakkhali Foods Ltd', city: 'Remote', kind: 'Job', flag: 'Salary looks unrealistic', submitted: 1 },
  { id: 32, title: 'Junior Backend Developer', company: 'Nexa Tech Ltd', city: 'Dhaka', kind: 'Job', flag: '', submitted: 1 },
  { id: 33, title: 'Field Research Intern', company: 'Sundarban Relief Trust', city: 'Khulna', kind: 'Internship', flag: '', submitted: 2 },
  { id: 34, title: 'Graduate Trainee, Credit', company: 'Dhaleshwari Capital', city: 'Dhaka', kind: 'Job', flag: 'Asks for a registration fee', submitted: 3 },
];
export const reports = [
  { id: 1, target: 'Data Entry Operator (Earn ৳50,000 from home!)', type: 'Opportunity', reason: 'Asks applicants to pay a registration fee', by: 'Student', status: 'open', when: 1 },
  { id: 2, target: 'user: fake.recruiter22', type: 'User', reason: 'Messaging students on personal channels', by: 'Student', status: 'open', when: 2 },
  { id: 3, target: 'Content Writer Intern', type: 'Opportunity', reason: 'Posting is a duplicate', by: 'Student', status: 'resolved', when: 6 },
  { id: 4, target: 'Karnaphuli Soft', type: 'Company', reason: 'Incorrect company details', by: 'Student', status: 'open', when: 4 },
];
export const users = [
  { id: 1, name: 'Nabila Ahmed', email: 'nabila.ahmed@example.com', role: 'Student', joined: 40, status: 'active' },
  { id: 2, name: 'Tahmid Hasan', email: 'tahmid@example.com', role: 'Student', joined: 22, status: 'active' },
  { id: 3, name: 'Nexa Tech Ltd', email: 'hr@nexatech.example.com', role: 'Company', joined: 90, status: 'active' },
  { id: 4, name: 'fake.recruiter22', email: 'x22@example.com', role: 'Company', joined: 3, status: 'suspended' },
  { id: 5, name: 'Sadia Islam', email: 'sadia@example.com', role: 'Student', joined: 15, status: 'active' },
  { id: 6, name: 'Padma Digital', email: 'jobs@padma.example.com', role: 'Company', joined: 60, status: 'active' },
];
export const activity = [
  ['shield', 'Verified company', 'Padma Digital', '2h'], ['check', 'Approved posting', 'UI/UX Design Intern', '3h'],
  ['flag', 'New report filed', 'Data Entry Operator', '5h'], ['x', 'Rejected posting', 'Graduate Trainee, Credit', '1d'], ['users', 'Suspended user', 'fake.recruiter22', '2d'],
];

// --- profile completeness (weights from the roadmap: 20/20/20/15/10/15) ---
export const projects = [{ title: 'Campus Event Finder', desc: 'Web app to discover university events, built with JavaScript and Firebase.', url: 'github.com/example/campus-events' }];
export const certs = [];
export const profileItems = () => [
  ['Basic information', 20, !!(student.name && student.email && student.phone)],
  ['Academic details', 20, !!(student.university && student.department && student.cgpa)],
  ['Add 5 or more skills', 20, student.skills.length >= 5],
  ['Add a project', 15, projects.length > 0],
  ['Add a certification', 10, certs.length > 0],
  ['Upload your CV', 15, !!student.cv],
];
export const completeness = () => profileItems().reduce((s, [, w, ok]) => s + (ok ? w : 0), 0);
