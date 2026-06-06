# Phase 1: Project Scaffolding & File Upload - Context

**Gathered:** 2026-06-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Set up Flask application structure, configure folders, and implement file upload logic with image format and size validation.

</domain>

<decisions>
## Implementation Decisions

### Environment & Scaffolding
- **D-01**: Initialize a Python `.venv` virtual environment in the project root.
- **D-02**: Set up standard directory structure matching the PRD exactly:
  - `app.py`
  - `requirements.txt`
  - `uploads/`
  - `outputs/processed/`
  - `outputs/text/`
  - `static/css/`, `static/js/`, `static/images/`
  - `templates/`
  - `utils/`

### File Storage Policy
- **D-03**: Store uploaded files in the local `uploads/` directory.
- **D-04**: Rename files using a unique timestamp/UUID suffix (e.g. `image_1717800000.png`) to prevent filename collisions.

### Validation & Error Responses
- **D-05**: Validate file uploads to accept only JPG, JPEG, and PNG extensions.
- **D-06**: Reject files that exceed the 10MB limit.
- **D-07**: Return JSON API error responses (e.g. `{ "error": "File exceeds 10MB limit" }`) to enable smooth frontend JS error displaying.

### Flask Config & Secrets
- **D-08**: Use a `.env` file loaded via `python-dotenv` to configure the application (e.g., `SECRET_KEY`, upload path config).
- **D-09**: Commit a `.env.example` file to document environment setup for future developers.

### the agent's Discretion
- The exact structure/naming of helper variables.
- The specific error messages returned by the JSON API (as long as they are friendly and clear).
- The exact Flask app initialization settings.

</decisions>

<specifics>
## Specific Ideas

- No specific requirements — open to standard approaches.

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Specifications
- `.planning/PROJECT.md` — Project context and core value definition.
- `.planning/REQUIREMENTS.md` — Full requirements traceability and categorizations.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None (Greenfield project, empty workspace).

### Established Patterns
- None.

### Integration Points
- Flask routing in `app.py` that will consume image processing utilities in Phase 2.

</code_context>

<deferred>
## Deferred Ideas

- None — discussion stayed within phase scope.

</deferred>

---

*Phase: 01-project-scaffolding-file-upload*
*Context gathered: 2026-06-06*
