# LittleSteps demo

Open `index.html` in a browser (double-click works; no build step or server needed).
Data lives in the browser only. Use "Reset demo data" at the bottom of the page to start over.

```
index.html          page shell, loads the scripts below in order
css/app.css         styles
assets/logo.png     logo
js/core/            utils (helpers), store (data, load/save, migration), ui (dialogs, toasts, errors), router (nav, render)
js/features/        one file per feature: children, classes, attendance, saferelease, comms, reminders,
                    fees, reports, staff, health, parent, enrolment, approvals, meals, dashboard
js/roles/           permissions (role table, scoping, switcher) and role-views (per-role screens)
js/main.js          start-up
```

Load order matters: `core` first, then `features`, then `roles` (which wraps feature screens), then `main.js`.
Add a new feature by creating `js/features/<name>.js`, registering its screen on `V` and in `NAV`
(`js/core/router.js`), listing it in `index.html`, and adding it to `RV` in `js/roles/permissions.js`.

Always use `open()`, `askText()` and `confirmBox()` (js/core/ui.js) for dialogs. Do not use the browser's
`prompt()` or `confirm()`: many in-app browsers block them and the action then silently does nothing.
