import os
from PIL import Image
import pytesseract

# Configure the Tesseract executable path
# Reads from environment variable or defaults to the standard installation path on Windows
tesseract_bin = os.getenv("TESSERACT_CMD", r"C:\Program Files\Tesseract-OCR\tesseract.exe")
pytesseract.pytesseract.tesseract_cmd = tesseract_bin

def extract_text_from_image(image_path):
    """
    Opens an image, extracts text using Tesseract OCR, and calculates
    the average confidence score of the recognized words.
    
    Returns:
        tuple: (extracted_text, average_confidence)
    """
    if not os.path.exists(image_path):
        raise FileNotFoundError(f"Source image not found: {image_path}")
        
    try:
        # Open the image using PIL
        with Image.open(image_path) as img:
            config_params = '-l eng --psm 6'
            
            # Extract raw text content
            extracted_text = pytesseract.image_to_string(img, config=config_params)
            
            # Get word-level details to calculate average confidence
            data = pytesseract.image_to_data(img, config=config_params, output_type=pytesseract.Output.DICT)
            
            # Process confidence scores
            confidences = data.get('conf', [])
            valid_confidences = []
            
            for c in confidences:
                try:
                    c_val = float(c)
                    # Tesseract reports -1 for non-word layout/blocks; filter them out
                    if c_val != -1:
                        valid_confidences.append(c_val)
                except (ValueError, TypeError):
                    continue
            
            # Compute arithmetic mean if we have valid confidence scores
            if valid_confidences:
                average_confidence = sum(valid_confidences) / len(valid_confidences)
            else:
                average_confidence = 0.0
                
            return extracted_text.strip(), average_confidence
            
    except Exception as e:
        raise RuntimeError(f"OCR extraction failed: {str(e)}")
