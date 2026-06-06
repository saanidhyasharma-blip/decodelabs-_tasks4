# Phase 3: Premium Glassmorphism UI & Dashboard - Context

**Gathered:** 2026-06-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Design and implement a premium, modern, glassmorphism dark mode web frontend for VisionText AI, featuring smooth animations, side-by-side image comparison, live OCR performance metrics, file dropzones, text copy-to-clipboard, and plain-text file download utilities.

</domain>

<decisions>
## Implementation Decisions

### Template Structure
- **D-01**: Build the frontend as a clean, modular application. Serve the index template (`index.html`) using Flask's `render_template` at the root `/` route.
- **D-02**: Pass results or handle rendering dynamically or via standard redirects. A single-page dynamic transition (or multi-view template) is preferred for premium micro-animations (e.g., uploading transitions directly to result display using AJAX/Fetch without a full page reload, or rendering a dynamic result view). Let's use a single-page architecture (SPA style inside `index.html`) or render `result.html` via Flask query parameters. A dynamic SPA approach inside a single beautifully animated `index.html` fits glassmorphism transitions and modern UX best. Let's make it a dynamic single-page dashboard for maximum wow factor!

### Styling & Glassmorphism Design System
- **D-03**: Create a curated, premium dark mode glassmorphism theme using CSS variables in `static/css/style.css`:
  - **Harmony Palette**: Dark slate/indigo backgrounds, glowing cyan/purple accent gradients.
  - **Glassmorphism**: Semi-transparent backgrounds (`rgba(255, 255, 255, 0.05)`), subtle borders (`rgba(255, 255, 255, 0.1)`), and backdrop filters (`backdrop-filter: blur(12px)`).
  - **Typography**: Outfit or Inter Google Fonts.
  - **Animations**: Soft fades, scaling hover states, and smooth slide-ins.

### Image Serving Routes
- **D-04**: To display uploaded and processed images in the browser, expose standard Flask static file delivery endpoints for the `uploads/` and `outputs/processed/` directories:
  - `/uploads/<filename>` -> Serve from `UPLOAD_FOLDER`
  - `/outputs/processed/<filename>` -> Serve from `PROCESSED_FOLDER`

### the agent's Discretion
- The exact color scheme matching the indigo/violet/cyan spectrum.
- The visual layout of the stats cards and icon selections.
- Loading indicator design (e.g., circular spinner vs typing progress text).

</decisions>

<specifics>
## Specific Ideas

- **Drag and Drop Zone**: Visual borders dashed with neon glow on dragover.
- **Side-by-Side View**: Dual card structure with image magnifying hover effects.
- **Copy & Download Buttons**: Instant status tooltips ("Copied!") on click.

</specifics>

<canonical_refs>
## Canonical References

### Project Specifications
- `.planning/PROJECT.md` — Project context and core goals.
- `.planning/REQUIREMENTS.md` — Requirement definitions and traceability.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `app.py` — Already handles file size and format validation in `/upload`.

### Integration Points
- Add routes in `app.py` to serve files from `uploads/` and `outputs/processed/`.
- Add template rendering route at `@app.route('/')` in `app.py` to return the `index.html` template.

</code_context>

<deferred>
## Deferred Ideas

- None.

</deferred>

---

*Phase: 03-premium-glassmorphism-ui-dashboard*
*Context gathered: 2026-06-06*
