# VisionText AI

## What This Is

A complete OCR (Optical Character Recognition) web application that extracts English text from uploaded images (JPG, JPEG, PNG). It uses a Python Flask backend integrated with OpenCV (for image preprocessing filters) and Tesseract OCR (via pytesseract) to process images, perform OCR, and display thresholded results, extracted text, and statistics in a modern, responsive frontend dashboard.

## Core Value

Provide accurate, preprocessed OCR text extraction from uploaded images, displaying both original and thresholded images with performance stats.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **FR-1**: System shall accept image uploads (JPG, JPEG, PNG up to 10MB) via a clean Home Page UI
- [ ] **FR-2**: System shall preprocess images using OpenCV (Grayscale, Gaussian Blur, Adaptive Thresholding)
- [ ] **FR-3**: System shall extract text using pytesseract configured for English support and PSM 6
- [ ] **FR-4**: System shall display extracted text and statistics (character/word counts, processing time, and confidence) on a Results Page
- [ ] **FR-5**: System shall save processed thresholded images in `/outputs/processed/`
- [ ] **FR-6**: System shall allow text download from the Results Page
- [ ] **FR-7**: System shall provide OCR statistics (character count, word count, processing time, average confidence score)
- [ ] Setup Flask backend with modular utilities (`utils/image_processor.py`, `utils/ocr_engine.py`) and Web routes
- [ ] Develop responsive Home Page (`index.html`) and Results Page (`result.html`) with glassmorphism Dark Mode styling

### Out of Scope

- **PDF OCR support** — Deferred to future stretch feature
- **Multi-language OCR** — English-only for v1
- **OCR history page** — Deferred to future stretch feature

## Context

- Academic Artificial Intelligence project demonstrating the integration of pre-trained AI libraries into a practical workflow.
- Development environment uses Python 3.11+, Flask, OpenCV, pytesseract, Pillow, and NumPy.

## Constraints

- **Tech Stack**: Python 3.11+, Flask, OpenCV, pytesseract, Pillow, NumPy, Vanilla HTML/CSS/JS.
- **Performance**: Process image and return results in under 5 seconds.
- **Security**: Validate image uploads (file format and size) to prevent malicious executions.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use PSM 6 for Tesseract | Assumes a uniform single block of text (typical for pages, invoices, signboards) | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-06-06 after initialization*
