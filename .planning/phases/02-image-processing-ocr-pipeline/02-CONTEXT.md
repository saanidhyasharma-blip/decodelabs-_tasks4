# Phase 2: Image Processing & OCR Pipeline - Context

**Gathered:** 2026-06-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Implement the core image processing utility (OpenCV) and the OCR text extraction engine (pytesseract) in the backend.

</domain>

<decisions>
## Implementation Decisions

### OpenCV Preprocessing Parameters
- **D-01**: Expose preprocessing parameters (Gaussian blur kernel, adaptive threshold block size, and adaptive threshold constant C) as optional arguments in the image processor function signatures with sensible defaults:
  - `kernel_size` default: `(5, 5)`
  - `block_size` default: `11`
  - `C` default: `2`

### Confidence Scores Extraction
- **D-02**: Retrieve OCR data using `pytesseract.image_to_data` to get TSV output. Parse the 'conf' column, filter out `-1` values (which indicate non-text blocks), and compute the arithmetic mean to determine the overall average confidence score.

### OCR Output Text Saving
- **D-03**: Save the extracted text as a persistent `.txt` file in `/outputs/text/` named with the unique timestamped filename matching the uploaded image (e.g., `image_1717800000.txt`).

### the agent's Discretion
- The exact implementation details of the parser for the pytesseract TSV output.
- The precise structure of error handling when pytesseract or OpenCV throws exceptions (e.g., corrupted file, missing tesseract binary).

</decisions>

<specifics>
## Specific Ideas

- No specific requirements — open to standard approaches.

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Specifications
- `.planning/PROJECT.md` — Project context and core goals.
- `.planning/REQUIREMENTS.md` — Requirement definitions and traceability.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `app.py` — Contains configuration folders and upload routing already configured.

### Established Patterns
- Loading upload paths and configs from environment variables in `app.py`.

### Integration Points
- Flask `/upload` API endpoint in `app.py` needs to call `utils/image_processor.py` to preprocess, and then `utils/ocr_engine.py` to extract text, before returning the JSON response.

</code_context>

<deferred>
## Deferred Ideas

- None — discussion stayed within phase scope.

</deferred>

---

*Phase: 02-image-processing-ocr-pipeline*
*Context gathered: 2026-06-06*
