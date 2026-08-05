# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static marketing site for **Billboard Salsa Music Week** (Cali, Colombia). Plain HTML/CSS/JS — no build tool, no bundler, no package.json, no test suite. Pages are edited directly and deployed as static files (open `index.html` in a browser, or serve the folder with any static file server, to preview).

## Site structure

- `index.html` + `styles.css` — main landing page (hero, agenda/schedule tabs, ponentes, sponsors, tickets, gallery). All page-specific JS is inline in a `<script>` block at the bottom of `index.html` (burger menu, day-tabs, countdown, lead form, cookie banner, gallery carousel, Instagram lightbox).
- `evento.html` — "El Evento" subpage (event info, sedes). Shares `styles.css`, has its own inline scripts, independent of `index.html`'s inline script.
- `patrocinadores.html` — sponsors subpage. Same pattern: shares `styles.css`, own inline scripts.
- `proyectosalsa/index.html` — standalone microsite for the "Talentos Emergentes" open call. Fully self-contained with its own inline `<style>` (does not use `styles.css`). Its form `fetch()`-POSTs to a Google Apps Script web app URL (`SHEET_URL`).
- `proyectosalsa/apps-script.gs` — the Google Apps Script backend (deployed separately via the Apps Script editor, not part of this repo's runtime). Receives the form POST and appends a row to a Google Sheet tab named `Postulaciones`. See the setup comment at the top of the file for deployment steps.
- `images/`, `logos/`, `logos_sin_fondo/`, `fondos/`, `Fondos Presentaciones/` — static image assets referenced by relative path from the HTML/CSS.
- `robots.txt` — served as-is.
- `BROADW.TTF` — custom display font, used only via `@font-face` in `proyectosalsa/index.html`'s inline `<style>`, not in `styles.css`.
- `main.js` — empty, unreferenced by any page; not part of the actual runtime.

## Working conventions

- Each top-level page (`index.html`, `evento.html`, `patrocinadores.html`) duplicates its own nav markup, mobile menu, countdown, and reveal-on-scroll logic inline rather than sharing a common JS file — when changing shared UI (nav, cookie banner, countdown), update it in every page that has it, not just one.
- Section IDs (`#agenda`, `#ponentes`, `#entradas`, etc.) are the cross-page navigation contract — `evento.html` and `patrocinadores.html` link back to `index.html#section-id`, and the agenda dropdown links use `data-agenda-day` to deep-link into a specific day tab. Keep IDs and `data-agenda-day` values in sync between the nav markup and the section/tab markup.
- Copy is in Spanish; keep new content consistent with that.

## Testing changes

There is no automated test suite. Verify changes by opening the affected HTML file(s) directly in a browser (or via a static server) and exercising the interactive bits relevant to the edit: nav/mobile menu, agenda day-tabs, countdown timer, ticket widget, gallery carousel, cookie banner, and (in `proyectosalsa/index.html`) the application form submission.
