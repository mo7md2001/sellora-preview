# Sellora — multi-page interactive preview (GitHub Pages)

Every button opens its own page: `index.html` landing (real explainer
`video.mp4`), `register.html` / `login.html` -> `dashboard.html`,
`tools.html` -> `tool.html?id=...` per tool, `plans.html` ->
`checkout.html?plan=...`, `account.html`, `tutorials.html`,
`admin.html` (demo payment approval, per-tool videos, masked API
settings). Shared `assets/style.css` + `assets/app.js`, same header
and simple 4-column footer on every page, Arabic RTL / English LTR,
light/dark, demo state in localStorage, mobile bottom nav.
No backend code, no payment numbers, no secrets. Social links point
to the real Facebook page and Instagram account (sellora.world).

Publish: push this folder's contents (including `video.mp4` and
`video-poster.png`) to the GitHub repo, GitHub Pages from branch root.
