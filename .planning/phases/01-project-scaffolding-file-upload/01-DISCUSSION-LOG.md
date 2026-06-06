# Phase 1: Project Scaffolding & File Upload - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-06
**Phase:** 1-Project Scaffolding & File Upload
**Areas discussed:** Environment & Scaffolding, File Storage Policy, Validation & Error Responses, Flask Config & Secrets

---

## Environment & Scaffolding

| Option | Description | Selected |
|--------|-------------|----------|
| Create .venv virtual env + PRD folders | Create a `.venv` virtual environment and set up folder structure matching the PRD exactly (`uploads/`, `outputs/`, `static/`, `templates/`, `utils/`) | ✓ |
| Set up folders only | Set up folders only, assume global Python dependencies are already installed (no local `.venv`) | |

**User's choice:** Create a `.venv` virtual environment and set up folder structure matching the PRD exactly.
**Notes:** Initializing virtualenv ensures dependency isolation from start.

---

## File Storage Policy

| Option | Description | Selected |
|--------|-------------|----------|
| Unique Suffix | Rename uploaded files using a unique timestamp/UUID suffix (e.g. `image_1717800000.png`) | ✓ |
| Overwrite | Keep original filename but overwrite existing files if they have the same name | |
| Prepended Hash | Prepend a short random hash (e.g. `a8f9b_image.png`) to the original filename | |

**User's choice:** Rename uploaded files using unique timestamp/UUID suffix.
**Notes:** Helps prevent collision and caching issues.

---

## Validation & Error Responses

| Option | Description | Selected |
|--------|-------------|----------|
| JSON API errors | Return JSON API error responses (e.g. `{ "error": "File exceeds 10MB limit" }`) | ✓ |
| Flash redirect | Use standard Flask flash messages and redirect the browser back to the Home page | |

**User's choice:** Return JSON API error responses for seamless AJAX/JS frontend handling.
**Notes:** Enables more dynamic error displaying in the Web UI.

---

## Flask Config & Secrets

| Option | Description | Selected |
|--------|-------------|----------|
| Dotenv file config | Use a `.env` file loaded via `python-dotenv` for secrets and upload/output folder configuration, with a committed `.env.example` | ✓ |
| Hardcode config | Hardcode configurations directly in `app.py` / `config.py` for simplicity | |

**User's choice:** Use `.env` file loaded via `python-dotenv` with a committed `.env.example`.
**Notes:** Separation of configuration and secrets from the codebase.

---

## the agent's Discretion

- Variable naming, exact JSON structure for responses, and precise Flask setup configs.

## Deferred Ideas

- None — discussion stayed within phase scope.

---

*Phase: 01-project-scaffolding-file-upload*
*Discussion log generated: 2026-06-06*
