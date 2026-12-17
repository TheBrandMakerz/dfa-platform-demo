# DFA Digital Platform — clickable demo

A static HTML demo of the proposed new platform for DFA (German-language academy, Cairo), built for client presentations. It uses the official DFA branding from `docs/design-kit/`.

Everything is plain HTML, CSS and a little vanilla JavaScript. No build step, no backend. All data is sample data.

## Run it

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765/. Start from `index.html` (cover page with a guided tour).

## What's inside

| Folder | Product |
|---|---|
| `index.html` | Cover page: the four products, guided tour, today vs new platform |
| `login.html` | Sign-in screen (Student / Teacher / Staff) |
| `site/` | Public website with placement test booking |
| `admin/` | Staff system: dashboard, tasks & workflows, reception, leads, messages, students, groups, scheduling, attendance, teachers, question bank, exams, results, invoices, overdue, requests, reports, team performance, corporate, HR (employees, leave, payroll, reviews), accounts, audit log, settings |
| `teacher/` | Teacher portal: classes, live online class, grades sheet, grading, students, schedule, library & training |
| `student/` | Student account: home, recordings & materials, exams & results, payments, requests, exam player |
| `assets/` | `css/dfa.css` design system, `js/app.js` shared shell and interactions, logo |
| `docs/` | Brand design kit and page conventions |

## Brand

Colors from the logo: black `#0B0B0C`, red `#C0392B`, gold `#F2C500` on off-white `#FAF8F3`. Typeface: Readex Pro. The thin black-red-gold stripe under top bars is the brand signature. See `docs/design-kit/brand-colors.json`.

## Adding a page

Read `docs/CONVENTIONS.md`, copy `admin/dashboard.html`, and set the `data-app`, `data-page`, `data-root` and `data-title` attributes on `<body>`. The sidebar, top bars and demo bar are added by `assets/js/app.js`.
