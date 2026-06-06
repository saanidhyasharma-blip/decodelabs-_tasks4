# Requirements: VisionText AI

**Defined:** 2026-06-06
**Core Value:** Provide accurate, preprocessed OCR text extraction from uploaded images, displaying both original and thresholded images with performance stats.

## v1 Requirements

### Image Upload (UPLD)

- [ ] **UPLD-01**: User can upload an image (JPG, JPEG, PNG) up to 10MB.
- [ ] **UPLD-02**: System validates uploads and rejects unsupported formats or files > 10MB with friendly errors.
- [ ] **UPLD-03**: System stores uploaded images temporarily on the server for processing.

### Image Preprocessing (PROC)

- [ ] **PROC-01**: System reads uploaded images and converts them to grayscale using OpenCV.
- [ ] **PROC-02**: System applies Gaussian Blur to the grayscale image to reduce noise.
- [ ] **PROC-03**: System applies Adaptive Thresholding to produce a binarized high-contrast image.
- [ ] **PROC-04**: System saves the preprocessed thresholded image to `/outputs/processed/`.

### OCR Extraction (OCRE)

- [ ] **OCRE-01**: System runs Tesseract OCR (via pytesseract) on the preprocessed image to extract text.
- [ ] **OCRE-02**: OCR configuration restricts language to English.
- [ ] **OCRE-03**: OCR engine uses Page Segmentation Mode (PSM) 6 (assume uniform single block of text).
- [ ] **OCRE-04**: OCR engine extracts word-level confidence scores to calculate an average confidence score.

### Frontend Dashboard (UIFD)

- [ ] **UIFD-01**: Home Page displays project title, description, file dropzone/upload section, and "Extract Text" trigger.
- [ ] **UIFD-02**: Results Page displays a two-column layout: Left column shows original and processed images; Right column shows extracted text and stats.
- [ ] **UIFD-03**: Results Page displays metrics: character count, word count, processing time (in seconds), and average confidence score (in %).
- [ ] **UIFD-04**: Results Page includes a "Download Text" button to save text as a `.txt` file.
- [ ] **UIFD-05**: Results Page includes a "Copy to Clipboard" button for easy text copying.
- [ ] **UIFD-06**: UI utilizes a premium glassmorphism dark mode design with responsive layouts.

## v2 Requirements

### Extended OCR Features

- **PDF-01**: Support OCR text extraction from uploaded PDF documents.
- **LANG-01**: Support multi-language OCR (e.g., Spanish, French, German).
- **HIST-01**: History page showing previous OCR extractions.
- **VIS-01**: Word-by-word visual overlay of confidence scores on the image.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Multi-language OCR | Standardizing on English for the academic AI v1 scope |
| PDF document parsing | Extends scope beyond basic image OCR pipeline |
| Cloud storage | Local filesystem storage (`uploads/` and `outputs/`) is sufficient for academic v1 demo |
| User authentication | No user logins needed for this tool |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| UPLD-01 | Phase 1 | Pending |
| UPLD-02 | Phase 1 | Pending |
| UPLD-03 | Phase 1 | Pending |
| PROC-01 | Phase 2 | Pending |
| PROC-02 | Phase 2 | Pending |
| PROC-03 | Phase 2 | Pending |
| PROC-04 | Phase 2 | Pending |
| OCRE-01 | Phase 2 | Pending |
| OCRE-02 | Phase 2 | Pending |
| OCRE-03 | Phase 2 | Pending |
| OCRE-04 | Phase 2 | Pending |
| UIFD-01 | Phase 3 | Pending |
| UIFD-02 | Phase 3 | Pending |
| UIFD-03 | Phase 3 | Pending |
| UIFD-04 | Phase 3 | Pending |
| UIFD-05 | Phase 3 | Pending |
| UIFD-06 | Phase 3 | Pending |

**Coverage:**
- v1 requirements: 17 total
- Mapped to phases: 17
- Unmapped: 0 ✓

---
*Requirements defined: 2026-06-06*
*Last updated: 2026-06-06 after initial definition*
