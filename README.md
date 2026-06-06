# VisionText AI — OCR-Based Text Recognition System

VisionText AI is a complete web application that extracts English text from images using Python, OpenCV image processing, and Tesseract OCR. It features a backend Flask API and a premium, responsive glassmorphism dark mode user interface dashboard.

This application is designed as an academic Artificial Intelligence project showcasing image enhancement binarization pipelines integrated with pre-trained neural network OCR models.

---

## Key Features

- **Futuristic Glassmorphism Interface**: Designed with CSS backdrop filters, smooth scaling interactions, glowing hover states, and dynamic slide-in views.
- **Robust File Ingestion**: Drag-and-drop zone or browse selector validating formats (PNG, JPG, JPEG) and file sizes (< 10MB) on the client and server.
- **Dynamic Loading State**: Shows real-time granular execution updates (e.g., "Applying Gaussian Blur...", "Running Tesseract OCR...") during processing.
- **OpenCV Binarization Comparison**: Converts uploads to grayscale, applies Gaussian Blur filtering, and runs Adaptive Thresholding binarization. Displays the original image side-by-side with the high-contrast output to show preprocessing quality.
- **Retro Typing Text Effect**: Extracted text renders character-by-character on a terminal-like display box.
- **Comprehensive API Statistics**: Tracks character counts, word counts, execution duration in seconds, and Tesseract average confidence scores (%).
- **Handoff Utilities**: Download the extracted text directly as a `.txt` file, or copy it to the clipboard with one click.
- **Local Persistent Storage**: Saves uploaded images, preprocessed images, and extracted text outputs in dedicated directories.

---

## Tech Stack

- **Backend**: Python 3.x, Flask (HTTP Routing & API serving)
- **Machine Learning & Image Processing**: OpenCV (Open Source Computer Vision Library), Pytesseract (Tesseract OCR Python wrapper), Pillow (PIL image operations)
- **Frontend**: Vanilla HTML5, CSS3 (CSS variables, backdrop filter grids, keyframe animations), JavaScript ES6 (Fetch API, drag-and-drop, navigator clipboard, blob downloaders)
- **Configuration**: Dotenv (environment variables management)

---

## Project Structure

```text
VisionText AI/
├── app.py                     # Flask application entry point & API routes
├── requirements.txt           # Python backend dependencies
├── .env                       # Environment configuration settings
├── .env.example               # Template environment configuration file
├── .gitignore                 # Untracked files configuration
├── static/
│   ├── css/
│   │   └── style.css          # Design system & glassmorphism styling
│   └── js/
│       └── main.js            # Frontend interactivity & AJAX submissions
├── templates/
│   └── index.html             # UI Dashboard HTML template
├── utils/
│   ├── image_processor.py     # OpenCV grayscale, blur & binarization utility
│   └── ocr_engine.py          # Pytesseract OCR engine wrapper & confidence calculator
├── uploads/                   # Local storage for uploaded images
└── outputs/
    ├── processed/             # Local storage for thresholded images
    └── text/                  # Local storage for extracted text files
```

---

## Prerequisites

To run this application locally, you must install Python 3.x and the **Tesseract OCR** binary on your system.

### Windows (Install Tesseract OCR)
1. Download the Tesseract installer from the [UB-Mannheim Tesseract releases page](https://github.com/UB-Mannheim/tesseract/wiki).
2. Install the binary, taking note of the installation folder. The application defaults to: `C:\Program Files\Tesseract-OCR\tesseract.exe`.
3. If installed in a custom path, add it to your environment variable `TESSERACT_CMD` in the `.env` file (e.g., `TESSERACT_CMD=D:\Tesseract\tesseract.exe`).

### Linux (Install Tesseract OCR)
```bash
sudo apt update
sudo apt install tesseract-ocr
sudo apt install libtesseract-dev
```

---

## Installation & Setup

1. **Clone or Navigate to the Directory**:
   ```bash
   cd "VisionText AI"
   ```

2. **Create a Python Virtual Environment**:
   ```bash
   python -m venv .venv
   ```

3. **Activate the Virtual Environment**:
   - **Windows (PowerShell)**:
     ```powershell
     .\.venv\Scripts\Activate.ps1
     ```
   - **Windows (CMD)**:
     ```cmd
     .\.venv\Scripts\activate.bat
     ```
   - **macOS/Linux**:
     ```bash
     source .venv/bin/activate
     ```

4. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Configure Environment Variables**:
   Copy `.env.example` to `.env`:
   - On Windows (PowerShell):
     ```powershell
     Copy-Item .env.example .env
     ```
   - On Linux/macOS:
     ```bash
     cp .env.example .env
     ```
   Verify settings inside `.env`. If you are using a non-default Tesseract path, add a line:
   ```text
   TESSERACT_CMD=C:\Your\Path\To\tesseract.exe
   ```

---

## Running the Application

1. Start the Flask development server:
   ```bash
   python app.py
   ```
2. Open your web browser and navigate to:
   ```text
   http://127.0.0.1:5000
   ```
3. Drag and drop or browse to select an image, and click **Extract Text** to start processing.
