# Phase 2: Image Processing & OCR Pipeline - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-06
**Phase:** 2-Image Processing & OCR Pipeline
**Areas discussed:** OpenCV Preprocessing Parameters, Confidence Scores Extraction, OCR Output Text Saving

---

## OpenCV Preprocessing Parameters

| Option | Description | Selected |
|--------|-------------|----------|
| Expose optional parameters in signatures | Expose parameters as optional arguments in function signatures with sensible defaults (kernel_size=(5, 5), block_size=11, C=2) for clean extensibility | ✓ |
| Hardcode parameters in function | Hardcode all parameters directly in the function for simplicity | |

**User's choice:** Expose parameters as optional arguments in function signatures with sensible defaults.
**Notes:** Allows tuning the parameters dynamically if needed in later stages.

---

## Confidence Scores Extraction

| Option | Description | Selected |
|--------|-------------|----------|
| Parse TSV data from image_to_data | Use `pytesseract.image_to_data` to parse TSV, filter out `-1` values, and compute the arithmetic mean of all actual word confidences | ✓ |
| Simpler approximation | Use a simpler character-count approximation or a fixed confidence score estimation | |

**User's choice:** Use `pytesseract.image_to_data` to parse TSV, filter out `-1` values, and compute arithmetic mean of word-level confidences.
**Notes:** Provides a realistic confidence metric representing OCR quality.

---

## OCR Output Text Saving

| Option | Description | Selected |
|--------|-------------|----------|
| Save text files on backend | Yes, save the extracted text to `/outputs/text/` (e.g., `image_1717800000.txt`) for backend persistence | ✓ |
| Return in API only | No, only return the text in the JSON API response and generate download content on the fly in the frontend | |

**User's choice:** Save extracted text to `/outputs/text/` for backend persistence.
**Notes:** Ensures data is safely stored on the server side and makes it easy to write a text download route.

---

## the agent's Discretion

- Exact implementation details of the parser for the pytesseract TSV output.
- The precise structure of error handling when pytesseract or OpenCV throws exceptions.

## Deferred Ideas

- None — discussion stayed within phase scope.

---

*Phase: 02-image-processing-ocr-pipeline*
*Discussion log generated: 2026-06-06*
