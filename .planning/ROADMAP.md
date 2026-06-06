# Roadmap: VisionText AI

## Overview

Build a complete OCR (Optical Character Recognition) web application that extracts text from images using Python, OpenCV, and Tesseract OCR. This roadmap guides the project from backend upload setup through image processing/OCR utility modules to a responsive, glassmorphism dark mode frontend dashboard.

## Phases

Phase Numbering:
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (e.g., 2.1): Urgent insertions

- [x] **Phase 1: Project Scaffolding & File Upload** - Set up Flask structure and implement secure file upload mechanics. (completed 2026-06-06)
- [x] **Phase 2: Image Processing & OCR Pipeline** - Implement OpenCV filters and Tesseract OCR engine backend. (completed 2026-06-06)
- [x] **Phase 3: Premium Glassmorphism UI & Dashboard** - Build modern responsive Home/Results pages with copy/download features. (completed 2026-06-06)

## Phase Details

### Phase 1: Project Scaffolding & File Upload
**Goal**: Set up the project directory structure, initialize the environment, and establish file upload logic with size/format validation.
**Depends on**: Nothing
**Requirements**: [UPLD-01, UPLD-02, UPLD-03]
**Success Criteria** (what must be TRUE):
  1. Directory structure matches standard layout with `uploads/`, `outputs/processed/`, and `outputs/text/`.
  2. Flask server runs locally and accepts JPG, JPEG, and PNG uploads up to 10MB.
  3. Uploaded files are rejected if they exceed 10MB or use unsupported file formats, displaying clear error messages.
**Plans**: 2 plans

Plans:
- [x] 01-01: Scaffolding, python environment, requirements, backend directories, and skeleton Flask app.
- [x] 01-02: File upload route, size/extension validation, and temporary storage handler.

### Phase 2: Image Processing & OCR Pipeline
**Goal**: Implement the core image processing utility (OpenCV) and the OCR text extraction engine (pytesseract).
**Depends on**: Phase 1
**Requirements**: [PROC-01, PROC-02, PROC-03, PROC-04, OCRE-01, OCRE-02, OCRE-03, OCRE-04]
**Success Criteria** (what must be TRUE):
  1. Image preprocessing successfully converts images to grayscale, applies Gaussian Blur, and performs Adaptive Thresholding.
  2. Processed thresholded images are saved in `/outputs/processed/` with unique filenames.
  3. Pytesseract processes images using PSM 6 in English and returns both raw text and average confidence score.
**Plans**: 3 plans

Plans:
- [x] 02-01: Create OpenCV image processor utility `utils/image_processor.py` for thresholding filters.
- [x] 02-02: Create OCR text extraction module `utils/ocr_engine.py` using pytesseract.
- [x] 02-03: Integrate image processor and OCR engine with Flask backend upload trigger.

### Phase 3: Premium Glassmorphism UI & Dashboard
**Goal**: Design and connect the responsive web UI with glassmorphism styling, metrics visualization, text download, and clipboard capabilities.
**Depends on**: Phase 2
**Requirements**: [UIFD-01, UIFD-02, UIFD-03, UIFD-04, UIFD-05, UIFD-06]
**Success Criteria** (what must be TRUE):
  1. Modern frontend features a responsive glassmorphism dark mode UI.
  2. Home Page has a clean drag-and-drop zone with a files list and progress visualization.
  3. Results Page displays side-by-side original/processed images, extracted text area, and statistics (word/character count, duration, confidence).
  4. Download Text and Copy to Clipboard buttons work correctly.
**Plans**: 3 plans

Plans:
- [x] 03-01: Build HTML templates (`index.html`, `result.html`) with glassmorphism dark mode CSS.
- [x] 03-02: Write JavaScript for file dropzone, clipboard copy, text download, and processing animations.
- [x] 03-03: Document project with standard README.md, screenshots placeholder, and run final verification checks.

## Progress

Execution Order:
Phases execute in numeric order: 1 → 2 → 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Project Scaffolding & File Upload | 2/2 | Complete    | 2026-06-06 |
| 2. Image Processing & OCR Pipeline | 3/3 | Complete    | 2026-06-06 |
| 3. Premium Glassmorphism UI & Dashboard | 3/3 | Complete    | 2026-06-06 |
