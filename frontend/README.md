# NextStepBD frontend (UI phase)

Vite multi-page site, plain HTML, CSS and JavaScript. 18 pages, one design system.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/

## Folders
- `src/css/styles.css`  design system (colors, buttons, cards, forms, tables, dark mode)
- `src/js/components.js` icons, navbars, sidebar shell, toast, modal, drawer, opportunity card
- `src/js/data.js`       MOCK data and the rule-based match score. Replace with API calls.
- `src/pages/*.js`       one script per page
- `index.html`, `login.html`, `register.html`, `opportunities.html`, `opportunity.html`
- `student/`, `company/`, `admin/`  role pages

## Pages
Public: home, login, register, opportunities (live filters), opportunity detail + apply modal.
Student: dashboard, profile (skills, CV upload checks), applications (status timeline), saved.
Company: dashboard, post opportunity (live preview), applicants (kanban + drawer + interview modal), profile.
Admin: overview, company verification, posting approvals, reports, users.

## Connecting the backend next
Look for `UI phase:` comments. Each marks where a Supabase Auth or Express API call replaces the mock.
Company names and numbers in `data.js` are fictional sample data.
