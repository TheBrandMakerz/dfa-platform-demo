# Conventions for demo pages

This is a static, clickable HTML demo of the new DFA digital platform, shown to the client (DFA, a German-language academy in Cairo). No build step, no framework. Open any page through a static server.

## Files

- `assets/css/dfa.css` — the whole design system. Use its classes; add page-specific CSS only in a small `<style>` block in the page head when something is truly unique to that page. Never redefine brand colors.
- `assets/js/app.js` — builds the demo bar, the admin sidebar + top bar, the teacher/student top nav, toasts, modals, drawers, tabs. Read its header comment for the data-attributes.
- `admin/dashboard.html` — **the reference page.** Copy its `<head>` exactly (fix the relative paths) and follow its structure.
- `docs/design-kit/` — logo, palette, `brand-colors.json` and `PROMPT.md` (the original design brief with 10 key screens; follow it where it describes a screen you build).

## Page skeleton

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head> …same as admin/dashboard.html… </head>
<body data-app="admin" data-page="students" data-root="../" data-title="Students" data-crumbs="Teaching">
<template id="top-actions"> <!-- optional, admin only: buttons placed in the top bar --> </template>
<main id="content">
  …page content only (no sidebar, no nav: app.js adds them)…
</main>
<!-- modals / drawers go here, outside main -->
<script src="../assets/js/app.js"></script>
<script> /* optional small page script */ </script>
</body>
</html>
```

`data-app`: `admin` (staff system, sidebar), `teacher` / `student` (portal top nav), `exam` (bare, distraction-free: no shell, only the demo bar), `site` (public website: demo bar only, page builds its own header), `bare` (login, launcher).

`data-page` must match the nav ids in `app.js` (`NAV`).

## Visual rules (from the brand kit)

- Black `--ink` is the main UI color (primary buttons, active menu). Red `--red` is the main call to action (one per view, ideally). Gold `--gold` for highlights, active states, badges. Status pills: `.pill.ok / .warn / .bad`.
- Off-white page, white cards (`.card`, 12px radius), thin warm borders. No gradients, no stock illustrations, no 3D, no glassmorphism, no emoji icons except ⚠ in alerts.
- The three-color `.stripe` is the brand signature; app.js already puts it under the top bars. Don't overuse it.
- AI features always say **"AI suggests · you approve"** (`.pill.ai`), and nothing AI-made reaches a student without a human approving it.
- English UI, left to right. German for course content (questions, lesson titles). Arabic only where noted (language switch, student survey).
- Every page must look complete and full at 1440px wide: realistic, dense, believable data. No lorem ipsum, no "TODO", no empty placeholder boxes.
- Make it clickable: tabs switch, filters toggle, buttons give a toast or open a modal/drawer, links go to the right page. Use the data-attributes in app.js before writing JS. Keep any page script small and vanilla.

## Canonical sample data (keep consistent across pages)

Branches: **Giza, Nasr City, Heliopolis, Online**. Giza rooms: Kassel (14), Bremen (12), Leipzig (10), Hamburg (test room, 20). Nasr City rooms: München, Köln, Dresden. Heliopolis rooms: Berlin, Frankfurt.

Levels: A1.1, A1.2, A2.1, A2.2, B1.1, B1.2, B2.1, B2.2, C1.1, plus Konversation and Prüfungsvorbereitung (Goethe exam prep). 16 lessons per level step, 3 hours each.

Teachers: **Mona Hassan** (A2/B1, Giza + Online), Karim Fawzy (B1/B2), Sara Mostafa (A1), Ahmed Nabil (A2), Hany Gamal (B2/C1), Laila Samir (Konversation), Omar Tarek (A1, Nasr City), Dina Ashraf (B1, Heliopolis).

Staff user: **Nourhan Adel**, branch manager, Giza. Reception: Mai Khaled.

Hero student: **Youssef Ibrahim**, level **A2.1**, group **G-131** (Online, Sun / Wed 19:00 – 22:00, teacher Mona Hassan, Zoom room "DFA-Online-3"), currently at lesson 9 of 16 ("Lektion 9: Das Perfekt"), attendance 8 of 9, next instalment EGP 1,200 due 20 Dec 2026, mobile 010 2345 6781, placement test result A2 (Reading 17/20, Listening 14/20, Grammar 15/20, Writing 12/20, Oral 13/20).

Other groups: G-118 A1.1 (Mona Hassan, Giza, Kassel, 10:00), G-121 A2.1 (Mona Hassan, Giza, Bremen, Sat / Tue 10:00), G-112 A2.1 (Ahmed Nabil, end-of-level exam today 17:00), G-109 B1.1 (Karim Fawzy), G-102 B2.1 (Hany Gamal), G-117 A1.2 (Sara Mostafa), G-125 A1.1 (new, starting this week), G-126 B1.1 Online, G-127 A2.1.

Other student names (Egyptian): Mariam Adel, Omar Khaled, Nada Sherif, Ahmed Samy, Salma Hany, Mostafa Reda, Habiba Wael, Ali Mahmoud, Farah Essam, Kareem Ashraf, Rana Magdy, Ziad Osama, Jana Tamer, Hassan Fathy, Malak Ayman, Seif Amr.

Money in EGP. Level step price: EGP 4,800 (or 2 instalments of EGP 2,400; online EGP 4,200). Placement test: EGP 300 (free if they enrol within 7 days).

Dates: today is **Wednesday 16 December 2026** (weekdays follow the real calendar).

## What this demo must show (why the client buys it)

The current setup is two disconnected systems (a Laravel admin portal and an ASP.NET evaluation portal) with duplicate data, no HTTPS, manual scheduling, quizzes that silently fail to start, teachers who can't edit grades, no review step before submitting an exam. The new platform is **one system**: one student record from first call → placement test → group → payments → classes → exams → certificate. Pages should quietly make that point (e.g. a student profile shows leads history, invoices, attendance and exam results together; an exam can't be opened unless the group dates are set and the page tells you why).

## Additions for the client's requirements (December 2026)

The client sent "System Upgrade Requirements" (8 sections: student services, academic, operations, logistics, management reporting, HR & payroll, finance, access & workflows). New pages and features must use these canonical facts:

People:
- Operations group leaders (every group has one, plus a primary and a secondary instructor): **Rana Fawzy** (Giza), **Mahmoud Saeed** (Online), **Heba Nour** (Nasr City), **Yasmin Ezzat** (Heliopolis).
- Learning consultants (LC team, sales): **Aya Hamdy**, **Kareem Lotfy**, **Nesma Ali**. Reception: Mai Khaled.
- Education supervisor (technical / academic complaints): **Dr. Amira Soliman**.
- Logistics coordinator (confirms new groups): **Sherif Adly**.
- HR manager: **Ghada Mansour**. Accountant: **Tamer Wahba**. Marketing: **Salma Fouad**.
- Staff total: 46 accounts (31 instructors, 15 staff).
- G-131: group leader Mahmoud Saeed, primary Mona Hassan, secondary Laila Samir. G-121: group leader Rana Fawzy, primary Mona Hassan, secondary Ahmed Nabil.

Rules (configurable in Settings, shown wherever they apply):
- Next-level eligibility: quiz average ≥ 60%, end-of-level exam ≥ 60 / 100, oral ≥ 12 / 20, attendance ≥ 75%, participation ≥ 50%. Youssef: quizzes 78%, exam 82, oral 18/20, attendance 89%, participation 85% → eligible.
- Recording replays: 3 per recording automatically; more needs an approved exception.
- Retake exam fee: EGP 500, booked and paid online.
- Attendance: 10+ minutes late = late; 3 absences in a level = follow-up call; 5 = dropout risk (a guide for staff, never an automatic judgement).
- Retention eligibility excludes: C1 finishers, failed, dropped, family-reunion students.
- Required documents before a profile is approved: signed contract + national ID or passport.
- Group planning: next groups planned ≥ 1 month before current groups end, then confirmed by Logistics.
- Payment links: new enrolment, next level, retake exam (sent by SMS / WhatsApp, valid 48 h).
- AI policy: AI may suggest scores for writing/speaking; a teacher always approves; AI-writing detection is only a flag for review, never a reason to fail.
