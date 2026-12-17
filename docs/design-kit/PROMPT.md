# DFA platform — design brief

You are designing high-fidelity UI mockups for the new web platform of DFA, a German-language academy in Cairo.

## Files in this kit
- `dfa-logo.png` — the official logo. Use it exactly as it is. Do not redraw, recolor or alter it.
- `palette.png` — the color palette as swatches.
- `brand-colors.json` — the same colors with hex values and where each is used, plus typography and shape rules.
- `PROMPT.md` — this brief.

## What to do
Read every file in the kit first. Then generate the screens below as images, one image per screen, in order. Start with Screen 1 now, without asking questions. After each image, continue to the next screen when I reply "next". Keep the exact same style, colors, typeface and components on every screen.

## Visual style for every screen
- Colors from the logo: black #0B0B0C, red #C0392B, gold #F2C500, on a warm off-white background #FAF8F3, with white cards and thin warm-grey borders #E6E1D6.
- Black is the main UI color (primary buttons, active menu item). Red is the main call to action. Gold is for highlights, active states and badges. Green, amber and red pills show status.
- Clean geometric sans-serif typeface close to the logo's lettering. English interface, left to right.
- A thin three-color stripe (black, red, gold) under the top bar is the brand signature.
- Rounded cards (12px), generous spacing, clear hierarchy. No gradients, no stock illustrations, no 3D, no glassmorphism.
- Desktop web layout, 1440px wide, flat front view of the screen only: no device frame, no perspective, no hands.
- Realistic sample data: Egyptian names, German course levels (A1.1, A2.1, B1.1), branches Giza, Nasr City, Heliopolis and Online. Small text must be legible and spelled correctly.

## Screen 1 — Login
Split layout. Left half: the DFA logo, the tagline "Deutschland hautnah kennenlernen", and a calm black panel with subtle gold and red geometric shapes. Right half: a white card titled "Sign in" with three role tabs (Student, Teacher, Staff), a mobile number or email field, a password field, "Remember me", "Forgot password?", a black "Sign in" button, and a link "New student? Take the placement test". A small language switch "EN | العربية" in the top corner.

## Screen 2 — Admin dashboard
Left sidebar with the logo and menu groups: Today (Dashboard, Reception, Follow-up), Teaching (Students, Groups, Scheduling, Attendance, Teachers), Exams (Question bank, Exams), Management (Invoices, Overdue, Requests, Reports, Settings). Main area: a branch selector, four KPI tiles (Active students 1,248, Classes today 37, Attendance this week 86%, Overdue payments 54 in red), a "Today's rooms" timetable grid with rooms as rows (Kassel, Bremen, Leipzig, Hamburg) and time slots as columns with colored class blocks, a "Teacher performance" table, and on the right a panel "Schedule suggestions" with a black-and-gold badge "AI suggests · you approve", one red conflict alert, and three suggestion cards each with Approve and Dismiss buttons.

## Screen 3 — Reception: register a new student
Same sidebar. At the top a highlighted card with a 4-step progress indicator: Test result, Group, Payment, Account. It shows the student's placement result (level A2 with a per-skill breakdown), then three recommended groups, each row with days, time, teacher, seats (for example 9 / 12) and a "Place here" button, plus secondary buttons "Open a new group" and "Add to waiting list". Below it a table of today's leads with status pills.

## Screen 4 — Scheduling: create a group
Same sidebar. Left card "New group" with selectors for course, branch and expected size and a red "Suggest slots" button, followed by three ranked options, each showing days, time, room with capacity, teacher, a one-line reason, a note "No room or teacher conflict", and an "Approve" button. Right card: one teacher's weekly timetable grid with existing classes as colored blocks and the suggested slot outlined in dashed red.

## Screen 5 — Exam player (student)
Minimal, distraction-free layout. Top: logo, exam title "End of A2.1 exam", and a black countdown timer with gold digits "42:18". A thin red progress bar and "Question 7 of 25 · Listening". A large white question card with a German question, an audio player with a note "You can play this 2 times", and four answer options as large selectable rows, one selected in black. Bottom: "Previous" and "Next" buttons, and a compact question navigator showing answered, unanswered and flagged questions.

## Screen 6 — Teacher portal: grading
Top navigation tabs: My classes, My students, Exams & grading. Four score tiles: Reading 18/20 auto, Listening 15/20 auto, Grammar 16/20 auto, Writing + oral "Waiting for you". Left card "Writing" with a badge "AI suggestion · pending until you approve": the student's German text with three mistakes highlighted in soft red, a list of corrections under it, and four rubric rows with editable score boxes. Right card "Oral" with an amber badge "Teacher only": four empty score inputs (Fluency, Pronunciation, Grammar, Comprehension), a note field, a total, and a red button "Approve and send result to student".

## Screen 7 — Teacher portal: my classes
Same top tabs. A table of the teacher's classes with class name, location (branch and room, or an "Online" badge with the Zoom room), days, time, students (for example 5 / 14) and exam status. Online classes have a red "Start online class" button. Below it, one opened class: a green-edged card "Online class · Live now" with an "End class" button, an attendance checklist of student names with a "Save attendance" button, and a side card "End-of-level exam" with a button "Open the exam for this group".

## Screen 8 — Unified student account: home
Top navigation: Home, Recordings & materials, Exams & results, Payments, Requests, with the student's name and level on the right. A wide black hero card "Next class: A2.1 · Lesson 9: Perfekt, today 7 – 10 PM" with a gold "Join live class" button. Three small cards: level progress ring (9 of 16 lessons), attendance (8 of 9, 89%), next instalment (EGP 1,200, due in 4 days). Then a "To do" list (an open end-of-level exam with a red "Start exam" button, a new recording, a quiz) and a row of three protected lesson recordings with a faint watermark.

## Screen 9 — Unified student account: exam result
Same top navigation, "Exams & results" active. A result card "End of A2.1 exam" with a green "Passed" pill and a total of 82 / 100, five skill bars (Reading, Listening, Grammar, Writing in red, Oral in gold) with scores out of 20, and a note "Writing: AI suggestion approved by the teacher. Oral: scored by the teacher in the interview." Beside it a card "Notes on your writing" with two corrected phrases, a short "Review before the next level" list, and a red button "Enrol in the next level".

## Screen 10 — Presentation hero image
On the same off-white background, show three of the screens you designed (Admin dashboard, Exam player, Student account home) side by side as clean flat browser windows with soft shadows, the DFA logo top left, and the title "DFA Digital Platform" in black. Keep the screens readable and identical to the earlier designs.
