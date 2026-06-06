import os
import cv2

def preprocess_image(image_path, output_dir, kernel_size=(5, 5), block_size=11, C=2):
    """
    Reads an image from image_path, applies grayscale conversion,
    Gaussian Blur noise reduction, and Adaptive Thresholding (binarization).
    Saves the processed high-contrast image to output_dir and returns its path.
    """
    if not os.path.exists(image_path):
        raise FileNotFoundError(f"Source image not found: {image_path}")
        
    # Read the image using OpenCV
    img = cv2.imread(image_path)
    if img is None:
        raise ValueError(f"Could not read image file: {image_path}")
        
    # Convert image to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Apply Gaussian Blur to reduce noise
    blurred = cv2.GaussianBlur(gray, kernel_size, 0)
    
    # Apply Adaptive Thresholding (Binarization)
    thresholded = cv2.adaptiveThreshold(
        blurred, 
        255, 
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
        cv2.THRESH_BINARY, 
        block_size, 
        C
    )
    
    # Ensure the output directory exists
    os.makedirs(output_dir, exist_ok=True)
    
    # Generate saved file path matching original name
    base_filename = os.path.basename(image_path)
    saved_path = os.path.join(output_dir, base_filename)
    
    # Save the processed image
    cv2.imwrite(saved_path, thresholded)
    
    return saved_path
