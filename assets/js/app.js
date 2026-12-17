/* DFA platform demo — shared shell and interactions.
 *
 * Every page sets on <body>:
 *   data-app   = "admin" | "teacher" | "student" | "exam" | "site" | "bare"
 *   data-page  = id of the current nav item (see NAV below)
 *   data-root  = relative path to the repo root, e.g. "../" from admin/
 *   data-title = page title for the admin top bar (optional)
 * Page content goes inside <main id="content">…</main>.
 *
 * Interactions without custom JS (data attributes):
 *   data-open="modalId"        open an .overlay (modal) or .drawer
 *   data-close                 close the nearest overlay / drawer
 *   data-toast="text"          show a toast (data-toast-type="ok|bad")
 *   data-tabs on a .tabs/.seg  switch panes: buttons carry data-tab="paneId",
 *                              panes carry data-pane="paneId"
 *   data-approve / data-dismiss on buttons inside .sug cards
 *   data-chip                  toggle .on on a chip (filters)
 */
(function () {
  "use strict";

  const body = document.body;
  const APP = body.dataset.app || "bare";
  const PAGE = body.dataset.page || "";
  const ROOT = body.dataset.root || "";
  const LOGO = ROOT + "assets/img/dfa-logo.png";

  /* ---------- Icons (24px stroke icons) ---------- */
  const I = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    desk: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14a6 6 0 013.5 6"/>',
    group: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    check: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12l3 3 5-6"/>',
    teacher: '<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0116 0"/><path d="M12 11v3"/>',
    bank: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    exam: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
    grade: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    bill: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3a2 2 0 110-4h.1a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.6 1.6 0 001.8.3H9a1.6 1.6 0 001-1.5V3a2 2 0 114 0v.1a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.6 1.6 0 00-.3 1.8V9a1.6 1.6 0 001.5 1H21a2 2 0 110 4h-.1a1.6 1.6 0 00-1.5 1z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 2-2.5 2-2.5 4M12 17h.01"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
  };
  const icon = (n, cls) =>
    '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || "") + "</svg>";
  window.DFAicon = icon;

  /* ---------- Navigation maps ---------- */
  const NAV = {
    admin: [
      { grp: "Today", items: [
        ["dashboard", "Dashboard", "admin/dashboard.html", "home"],
        ["tasks", "Tasks", "admin/tasks.html", "check", 9],
        ["reception", "Reception", "admin/reception.html", "desk"],
        ["leads", "Leads & follow-up", "admin/leads.html", "phone", 12],
        ["messages", "Messages", "admin/messages.html", "bell"],
      ]},
      { grp: "Teaching", items: [
        ["students", "Students", "admin/students.html", "users"],
        ["groups", "Groups", "admin/groups.html", "group"],
        ["scheduling", "Scheduling", "admin/scheduling.html", "cal"],
        ["attendance", "Attendance", "admin/attendance.html", "check"],
        ["teachers", "Teachers", "admin/teachers.html", "teacher"],
      ]},
      { grp: "Exams", items: [
        ["questions", "Question bank", "admin/question-bank.html", "bank"],
        ["exams", "Exams & quizzes", "admin/exams.html", "exam"],
        ["results", "Results", "admin/results.html", "grade"],
      ]},
      { grp: "Management", items: [
        ["invoices", "Invoices", "admin/invoices.html", "bill"],
        ["overdue", "Overdue", "admin/overdue.html", "clock", 54],
        ["requests", "Requests", "admin/requests.html", "inbox", 7],
        ["reports", "Reports", "admin/reports.html", "chart"],
        ["performance", "Team performance", "admin/performance.html", "grade"],
        ["corporate", "Corporate", "admin/corporate.html", "desk"],
      ]},
      { grp: "People", items: [
        ["employees", "Employees", "admin/hr-employees.html", "users"],
        ["leave", "Leave", "admin/hr-leave.html", "cal"],
        ["payroll", "Payroll", "admin/hr-payroll.html", "card"],
        ["reviews", "Reviews & training", "admin/hr-reviews.html", "teacher"],
      ]},
      { grp: "System", items: [
        ["accounts", "Accounts", "admin/accounts.html", "users"],
        ["audit", "Audit log", "admin/audit.html", "clock"],
        ["settings", "Settings", "admin/settings.html", "gear"],
      ]},
    ],
    teacher: [
      ["classes", "My classes", "teacher/classes.html"],
      ["students", "My students", "teacher/students.html"],
      ["grading", "Exams & grading", "teacher/grading.html"],
      ["schedule", "My schedule", "teacher/schedule.html"],
      ["library", "Library & training", "teacher/library.html"],
    ],
    student: [
      ["home", "Home", "student/home.html"],
      ["materials", "Recordings & materials", "student/materials.html"],
      ["results", "Exams & results", "student/results.html"],
      ["payments", "Payments", "student/payments.html"],
      ["requests", "Requests", "student/requests.html"],
    ],
  };

  const PEOPLE = {
    admin: { name: "Nourhan Adel", role: "Branch manager · Giza", ini: "NA" },
    teacher: { name: "Mona Hassan", role: "Teacher · A2 / B1", ini: "MH" },
    student: { name: "Youssef Ibrahim", role: "A2.1 · Giza", ini: "YI" },
  };

  /* ---------- Demo bar ---------- */
  function demoBar() {
    const parts = [
      ["site", "Website", "site/index.html"],
      ["admin", "Staff system", "admin/dashboard.html"],
      ["teacher", "Teacher portal", "teacher/classes.html"],
      ["student", "Student account", "student/home.html"],
    ];
    const cur = APP === "exam" ? "student" : APP;
    const links = parts
      .map(([k, t, h]) => '<a href="' + ROOT + h + '"' + (k === cur ? ' class="on" aria-current="true"' : "") + ">" + t + "</a>")
      .join("");
    return (
      '<div class="demobar" role="navigation" aria-label="Demo navigation">' +
      '<span class="tag">Demo</span>' +
      '<a href="' + ROOT + 'index.html" style="color:#fff;text-decoration:none;font-weight:600;white-space:nowrap">DFA Digital Platform</a>' +
      "<nav>" + links + "</nav>" +
      '<div class="right"><span class="small">Sample data only</span>' +
      '<a href="' + ROOT + 'login.html">Sign in screen</a></div>' +
      "</div>"
    );
  }

  /* ---------- Admin shell ---------- */
  function adminShell(content) {
    const groups = NAV.admin
      .map((g) =>
        '<div class="grp">' + g.grp + "</div>" +
        g.items
          .map(([id, label, href, ic, badge]) =>
            '<a class="nav' + (id === PAGE ? " on" : "") + '" href="' + ROOT + href + '"' + (id === PAGE ? ' aria-current="page"' : "") + ">" +
            icon(ic) + "<span>" + label + "</span>" + (badge ? '<span class="badge-num">' + badge + "</span>" : "") + "</a>")
          .join(""))
      .join("");
    const p = PEOPLE.admin;
    const title = body.dataset.title || "";
    const crumbs = body.dataset.crumbs || "";
    const acts = document.getElementById("top-actions");
    return (
      '<div class="shell">' +
      '<aside class="side" aria-label="Main menu">' +
      '<a class="logo" href="' + ROOT + 'admin/dashboard.html"><img src="' + LOGO + '" alt="DFA"></a>' +
      groups +
      '<div class="me"><span class="avatar ink">' + p.ini + "</span><div>" + p.name + "<small>" + p.role + "</small></div></div>" +
      "</aside>" +
      '<div class="shell-main">' +
      '<div class="topbar">' +
      "<div>" + (crumbs ? '<div class="crumbs">' + crumbs + "</div>" : "") + "<h1>" + title + "</h1></div>" +
      '<div class="acts" id="top-acts-slot">' +
      '<select class="branch-sel" aria-label="Branch"><option>All branches</option><option selected>Giza</option><option>Nasr City</option><option>Heliopolis</option><option>Online</option></select>' +
      '<button class="btn ghost sm" aria-label="Notifications" data-toast="3 new notifications: 2 placement tests booked, 1 complaint">' + icon("bell") + "</button>" +
      "</div></div>" +
      '<div class="stripe"></div>' +
      '<div class="page" id="page-slot"></div>' +
      "</div></div>"
    );
  }

  /* ---------- Portal shell (teacher / student) ---------- */
  function portalShell(kind) {
    const p = PEOPLE[kind];
    const links = NAV[kind]
      .map(([id, label, href]) => '<a href="' + ROOT + href + '"' + (id === PAGE ? ' class="on" aria-current="page"' : "") + ">" + label + "</a>")
      .join("");
    return (
      '<header class="pnav">' +
      '<a class="logo" href="' + ROOT + NAV[kind][0][2] + '"><img src="' + LOGO + '" alt="DFA"></a>' +
      '<nav class="links" aria-label="Portal menu">' + links + "</nav>" +
      '<div class="who"><button class="btn ghost sm" aria-label="Notifications" data-toast="No new notifications">' + icon("bell") + "</button>" +
      "<div style=\"text-align:end\">" + p.name + "<small>" + p.role + "</small></div>" +
      '<span class="avatar ' + (kind === "teacher" ? "red" : "gold") + '">' + p.ini + "</span></div>" +
      "</header>" +
      '<div class="stripe"></div>' +
      '<div class="pwrap" id="page-slot"></div>'
    );
  }

  /* ---------- Mount ---------- */
  function mount() {
    const main = document.getElementById("content");
    if (!main) return;
    const top = document.createElement("div");
    top.innerHTML = demoBar();
    body.prepend(top.firstChild);

    let shellHTML = "";
    if (APP === "admin") shellHTML = adminShell();
    else if (APP === "teacher" || APP === "student") shellHTML = portalShell(APP);

    if (shellHTML) {
      const wrap = document.createElement("div");
      wrap.innerHTML = shellHTML;
      main.before(...wrap.childNodes);
      const slot = document.getElementById("page-slot");
      slot.append(...main.childNodes);
      main.remove();
      slot.id = "content";
      slot.setAttribute("role", "main");
      // move page-specific top actions into the admin top bar
      const acts = document.querySelector("template#top-actions");
      const actSlot = document.getElementById("top-acts-slot");
      if (acts && actSlot) actSlot.prepend(acts.content.cloneNode(true));
    }

    const t = document.createElement("div");
    t.className = "toasts";
    t.setAttribute("aria-live", "polite");
    body.append(t);
    if (body.dataset.title) document.title = body.dataset.title + " · DFA demo";
  }

  /* ---------- Toast ---------- */
  function toast(msg, type) {
    const box = document.querySelector(".toasts");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.textContent = msg;
    box.append(el);
    setTimeout(() => el.remove(), 3200);
  }
  window.DFAtoast = toast;

  /* ---------- Modals / drawers ---------- */
  function openLayer(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    if (el.classList.contains("drawer")) {
      let ov = document.getElementById("drawer-ov");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "drawer-ov";
        ov.className = "overlay";
        ov.style.zIndex = 79;
        ov.addEventListener("click", closeAll);
        body.append(ov);
      }
      ov.classList.add("open");
    }
    const f = el.querySelector("input,select,textarea,button:not(.x)");
    if (f) setTimeout(() => f.focus(), 50);
  }
  function closeAll() {
    document.querySelectorAll(".overlay.open,.drawer.open").forEach((e) => e.classList.remove("open"));
  }
  window.DFAopen = openLayer;
  window.DFAclose = closeAll;

  /* ---------- Delegated interactions ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open],[data-close],[data-toast],[data-tab],[data-approve],[data-dismiss],[data-chip]");
    if (!t) {
      if (e.target.classList && e.target.classList.contains("overlay")) closeAll();
      return;
    }
    if (t.hasAttribute("data-open")) { e.preventDefault(); openLayer(t.dataset.open); }
    if (t.hasAttribute("data-close")) { e.preventDefault(); closeAll(); }
    if (t.hasAttribute("data-tab")) {
      e.preventDefault();
      const bar = t.closest("[data-tabs]");
      if (bar) {
        bar.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b === t));
        // Scope: the element named by data-tabs, else the nearest ancestor
        // holding a pane for one of this bar's tabs (so tab sets don't collide).
        const ids = [...bar.querySelectorAll("[data-tab]")].map((b) => b.dataset.tab);
        let scope = bar.dataset.tabs ? document.getElementById(bar.dataset.tabs) : null;
        if (!scope) {
          scope = bar.parentElement;
          const has = (el) => ids.some((id) => el.querySelector('[data-pane="' + CSS.escape(id) + '"]'));
          while (scope && !has(scope)) scope = scope.parentElement;
        }
        if (scope) {
          scope.querySelectorAll("[data-pane]").forEach((p) => {
            if (ids.includes(p.dataset.pane)) p.classList.toggle("hidden", p.dataset.pane !== t.dataset.tab);
          });
        }
      }
    }
    if (t.hasAttribute("data-approve") || t.hasAttribute("data-dismiss")) {
      e.preventDefault();
      const card = t.closest(".sug, [data-card]");
      if (card) {
        const ok = t.hasAttribute("data-approve");
        card.classList.add(ok ? "is-done" : "is-dismissed");
        const acts = card.querySelector(".acts");
        if (acts) acts.innerHTML = ok ? '<span class="pill ok">Approved</span>' : '<span class="pill plain">Dismissed</span>';
        toast(ok ? (t.dataset.approve || "Approved") : (t.dataset.dismiss || "Dismissed"), ok ? "ok" : "");
      }
    }
    if (t.hasAttribute("data-chip")) {
      t.classList.toggle("on");
    }
    if (t.hasAttribute("data-toast")) {
      e.preventDefault();
      toast(t.dataset.toast, t.dataset.toastType);
      if (t.hasAttribute("data-close-after")) closeAll();
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

  // Simple client-side table search: <input data-filter="tableId">
  document.addEventListener("input", (e) => {
    const inp = e.target.closest("[data-filter]");
    if (!inp) return;
    const q = inp.value.trim().toLowerCase();
    const tb = document.getElementById(inp.dataset.filter);
    if (!tb) return;
    tb.querySelectorAll("tbody tr").forEach((r) => { r.hidden = q && !r.textContent.toLowerCase().includes(q); });
  });

  mount();
})();
