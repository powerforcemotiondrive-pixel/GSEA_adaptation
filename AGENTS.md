# ENAC GSEA Adaptation Course — AI Agent Guidelines & Architecture Rules

This repository houses the **GSEA Adaptation English Learning Portal and SCORM 1.2 Package** for ENAC (École Nationale de l'Aviation Civile). It follows the exact visual design system, offline SCORM invariants, and governance rules of the `GSEA_semester_1` hub, streamlined to a flat **6-card deck** (no modules and no tracks).

---

## 1. System Architecture & Invariant Rules (Permanent)

### A. SCORM 1.2 Strict Offline Self-Containment
- **Zero External Dependencies**: Must run 100% offline inside LMS environments (ENAC Moodle / eCampus) and standalone `.iso`/`.dmg` packages. Do not use external CDNs for scripts, fonts, icons, or stylesheets.
- **Asset Indexing**: Every distributed asset (HTML, compiled `output.css`, local images, presentation decks) must be tracked in `imsmanifest.xml`.
- **Packaging Integrity**: Use `npm run package` to compile `index.html` and minified `output.css`, validate `imsmanifest.xml`, update `CHECKSUMS.sha256`, and bundle `dist/GSEA_Adaptation_SCORM.zip`, `dist/GSEA_Adaptation_Offline.iso`, and `dist/GSEA_Adaptation_Mac.dmg`.

### B. Flat 6-Card Deck Structure (No Modules, No Tracks)
- **Six Study Areas**:
  1. `01` — Introduction
  2. `02` — Vocabulary (Light-Mode 35-Slide Presentation Deck: `vocabulary-slides.html`)
  3. `03` — Fluency
  4. `04` — Pronunciation
  5. `05` — Grammar
  6. `06` — Aviation
- Do NOT introduce AG/AT track switchers or Module 1/2/3 tabs unless explicitly instructed.

### C. Build & Deployment Runbook
- Human-editable source files live under `src/template.html`, `src/input.css`, and `src/js/01-scorm-engine.js`–`04-init.js`.
- `npm run build`: Compiles `src/` into `index.html` and builds minified `output.css`.
- `npm run package`: Builds SCORM `.zip`, `.iso`, and `.dmg` installers.

### D. Mandatory Pre-Implementation Response & Approval Gate
- All questions, requests, or suggested modifications require a clear review and proposal BEFORE editing files, ending with a prompt asking whether to proceed (`PX` / Approved) or adjust.
- Keep routine confirmations ultra-concise (Level 1 default).

### E. Plain English & Global B2 Accessibility
- Use clear, plain English easily understood by learners worldwide.
- Never use pedagogical jargon (e.g. `"scaffolding"`, `"discourse markers"`, `"syntactic complexity"`) or the word `"faculty"` (use `"Teachers"` / `"Teaching Team"`).
- Never refer to GSEA / TSEEAC students as `"engineers"` (use `"aviation trainees"`, `"civil aviation specialists"`, or `"students"`).

### F. "Cockpit Clarity" Visual Design & Icon Discipline
- **60–30–10 Palette**: Neutral white/slate canvas, crisp `1px solid` borders (`border-slate-200`), and Aviation Amber (`#d97706`) focal highlights.
- **Uniform 1px Card Chassis**: Never use `border-l-4` heavy left stripes on cards or callouts.
- **Zero Decorative Icons & Emojis**: Never place decorative emojis in headings, tabs, pills, or worksheets.
- **Light Mode Presentation Standard**: Slide decks (`vocabulary-slides.html`) use clean, bright light-mode projector styling.

### G. Invisible Copyright & Cryptographic Integrity
- Protect Phil PARRIS's authorship under French Intellectual Property law (Articles L.111-1 & L.121-1 CPI) invisibly via `<meta>` tags, HTML comments, `window.__GSEA_PROGRAMME_AUTH`, `COPYRIGHT.md`, and `CHECKSUMS.sha256`.

### H. Automatic Atomic Commit & Push Protocol
- Whenever instructed to `"Commit"` or `"Commit changes"`, execute `git commit` AND `git push origin main` together in one step.
