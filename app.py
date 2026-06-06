import os
import time
from flask import Flask, jsonify, request, render_template, send_from_directory
from dotenv import load_dotenv
from werkzeug.utils import secure_filename

from utils.image_processor import preprocess_image
from utils.ocr_engine import extract_text_from_image

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)

# Configure Flask app settings
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'default_secret_key')
app.config['UPLOAD_FOLDER'] = os.getenv('UPLOAD_FOLDER', 'uploads')
app.config['PROCESSED_FOLDER'] = os.getenv('PROCESSED_FOLDER', 'outputs/processed')
app.config['TEXT_FOLDER'] = os.getenv('TEXT_FOLDER', 'outputs/text')

# Enforce 10MB file size limit (10 * 1024 * 1024 bytes)
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024

# Ensure the upload and output directories exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
os.makedirs(app.config['PROCESSED_FOLDER'], exist_ok=True)
os.makedirs(app.config['TEXT_FOLDER'], exist_ok=True)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/uploads/<path:filename>')
def serve_upload(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

@app.route('/outputs/processed/<path:filename>')
def serve_processed(filename):
    return send_from_directory(app.config['PROCESSED_FOLDER'], filename)

@app.route('/upload', methods=['POST'])
def upload_file():
    # Capture start time to calculate processing duration
    start_time = time.time()
    
    # Check if the post request has the file part
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    
    # If the user does not select a file, the browser submits an
    # empty file without a filename.
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        # Generate unique filename with timestamp suffix
        name, ext = os.path.splitext(filename)
        timestamp = int(time.time())
        unique_filename = f"{name}_{timestamp}{ext}"
        
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        file.save(filepath)
        
        try:
            # Run image preprocessing (grayscale, Gaussian Blur, Adaptive Thresholding)
            processed_filepath = preprocess_image(filepath, app.config['PROCESSED_FOLDER'])
            
            # Run Tesseract OCR extraction on preprocessed image
            text, confidence = extract_text_from_image(processed_filepath)
            
            # Save extracted text content locally
            text_filename = f"{name}_{timestamp}.txt"
            text_filepath = os.path.join(app.config['TEXT_FOLDER'], text_filename)
            with open(text_filepath, "w", encoding="utf-8") as f:
                f.write(text)
                
            # Calculate metrics
            char_count = len(text)
            word_count = len(text.split())
            duration = time.time() - start_time
            
            return jsonify({
                "success": True,
                "filename": unique_filename,
                "original_path": filepath,
                "processed_path": processed_filepath,
                "text": text,
                "statistics": {
                    "char_count": char_count,
                    "word_count": word_count,
                    "duration": duration,
                    "confidence": confidence
                }
            }), 200
            
        except Exception as e:
            return jsonify({
                "error": f"Failed to process image or extract text: {str(e)}"
            }), 500
    
    return jsonify({"error": "Invalid file format. Supported formats: JPG, JPEG, PNG"}), 400

@app.errorhandler(413)
def request_entity_too_large(error):
    return jsonify({"error": "File exceeds 10MB limit"}), 413

if __name__ == '__main__':
    # Start the Flask development server
    app.run(host='0.0.0.0', port=5000, debug=True)
