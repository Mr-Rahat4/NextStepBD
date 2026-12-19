# SkillRoute – Phases 1–3 (Requirements, UI/UX, Frontend)

Django 5 + Tailwind CSS + vanilla JS. The frontend runs on **sample data** (`common/demo_data.py`);
Phase 4 replaces it with real models. Matching and profile-completeness logic (`matching/services.py`) is real and tested.

## Run
```bash
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Open http://127.0.0.1:8000 . On the login page pick Student / Company / Admin to preview each dashboard.

## Edit styles (optional)
```bash
npm install
npm run build:css      # or: npm run watch:css
```
Design tokens: `tailwind.config.js`; components: `static/src/input.css`.

## Test
```bash
python manage.py test
```

## Where things are
- `templates/layouts/` public, student, company, admin layouts · `templates/partials/` reusable components
- `static/js/app.js` filters, bookmarks, validation, CV check, toasts
- 8 domain apps: accounts, profiles, companies, opportunities, applications, notifications, matching, dashboard
