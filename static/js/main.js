document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const uploadPanel = document.getElementById('upload-panel');
    const loadingPanel = document.getElementById('loading-panel');
    const resultsPanel = document.getElementById('results-panel');
    
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');
    const fileInfo = document.getElementById('file-info');
    const selectedFilename = document.getElementById('selected-filename');
    const extractBtn = document.getElementById('extract-btn');
    
    const loadingText = document.getElementById('loading-text');
    
    const originalPreview = document.getElementById('original-preview');
    const processedPreview = document.getElementById('processed-preview');
    
    const metricConfidence = document.getElementById('metric-confidence');
    const metricDuration = document.getElementById('metric-duration');
    const metricWords = document.getElementById('metric-words');
    const metricChars = document.getElementById('metric-chars');
    const extractedTextarea = document.getElementById('extracted-text');
    
    const copyBtn = document.getElementById('copy-btn');
    const downloadBtn = document.getElementById('download-btn');
    const backBtn = document.getElementById('back-btn');
    const toast = document.getElementById('toast');
    
    // Variables
    let selectedFile = null;
    let typingInterval = null;
    let loadingInterval = null;
    
    // Switch views smoothly
    function showPanel(panelToShow) {
        [uploadPanel, loadingPanel, resultsPanel].forEach(panel => {
            panel.classList.remove('active');
        });
        panelToShow.classList.add('active');
    }
    
    // Toast notification utility
    let toastTimeout;
    function showToast(message, isError = false) {
        toast.textContent = message;
        if (isError) {
            toast.style.borderColor = '#ff4a4a';
            toast.style.boxShadow = '0 10px 25px rgba(255, 74, 74, 0.3)';
        } else {
            toast.style.borderColor = 'var(--accent-cyan)';
            toast.style.boxShadow = '0 10px 25px rgba(0, 242, 254, 0.3)';
        }
        toast.classList.add('show');
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    // Drag & Drop Bindings
    ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.add('dragover');
        }, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.remove('dragover');
        }, false);
    });
    
    dropzone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const file = dt.files[0];
        handleFileSelection(file);
    });
    
    dropzone.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        handleFileSelection(file);
    });
    
    // Validate and handle selected file
    function handleFileSelection(file) {
        if (!file) return;
        
        // Allowed formats
        const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const allowedExtensions = ['png', 'jpg', 'jpeg'];
        
        if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
            showToast('Unsupported file type. Please upload a PNG or JPG/JPEG image.', true);
            resetUploadState();
            return;
        }
        
        // File size check: 10MB limit
        if (file.size > 10 * 1024 * 1024) {
            showToast('File size exceeds 10MB limit.', true);
            resetUploadState();
            return;
        }
        
        selectedFile = file;
        selectedFilename.textContent = file.name;
        fileInfo.style.display = 'block';
        extractBtn.disabled = false;
        
        showToast('Image loaded successfully.');
    }
    
    function resetUploadState() {
        selectedFile = null;
        fileInput.value = '';
        fileInfo.style.display = 'none';
        selectedFilename.textContent = 'none';
        extractBtn.disabled = true;
    }
    
    // Loading indicator animation loop
    function startLoadingAnimation() {
        const messages = [
            "Grayscaling & denoising pixels...",
            "Applying Gaussian Blur filters...",
            "Binarizing with Adaptive Thresholding...",
            "Running Tesseract OCR neural layers...",
            "Validating characters & word confidences..."
        ];
        
        let msgIndex = 0;
        loadingText.textContent = messages[0];
        
        clearInterval(loadingInterval);
        loadingInterval = setInterval(() => {
            msgIndex = (msgIndex + 1) % messages.length;
            loadingText.textContent = messages[msgIndex];
        }, 1200);
    }
    
    function stopLoadingAnimation() {
        clearInterval(loadingInterval);
    }
    
    // Character-by-character text typing animation
    function typeExtractedText(text) {
        extractedTextarea.value = '';
        let index = 0;
        clearInterval(typingInterval);
        
        if (!text || text.trim() === '') {
            extractedTextarea.value = '(No text found in this image. Preprocessing might have thinned out thin line strokes, or image lacks text.)';
            return;
        }
        
        // Calculate dynamic typing speed based on content length to not take forever on long texts
        const baseSpeed = 8; // ms per character
        const maxCharacters = 1000;
        const speed = text.length > maxCharacters ? 2 : baseSpeed;
        
        typingInterval = setInterval(() => {
            if (index < text.length) {
                extractedTextarea.value += text[index];
                index++;
                extractedTextarea.scrollTop = extractedTextarea.scrollHeight; // Keep scrolling down
            } else {
                clearInterval(typingInterval);
            }
        }, speed);
    }
    
    // Upload Action Trigger
    extractBtn.addEventListener('click', () => {
        if (!selectedFile) return;
        
        // Disable trigger button
        extractBtn.disabled = true;
        
        // Enter loading state
        showPanel(loadingPanel);
        startLoadingAnimation();
        
        // Construct API form data
        const formData = new FormData();
        formData.append('file', selectedFile);
        
        // POST to backend upload route
        fetch('/upload', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(errData => {
                    throw new Error(errData.error || `Server responded with status ${response.status}`);
                });
            }
            return response.json();
        })
        .then(data => {
            if (data.success) {
                // Populate preview images
                // Note: display using static routes
                originalPreview.src = `/uploads/${data.filename}`;
                processedPreview.src = `/outputs/processed/${data.filename}`;
                
                // Populate metrics
                metricConfidence.textContent = `${Math.round(data.statistics.confidence)}%`;
                metricDuration.textContent = `${data.statistics.duration.toFixed(2)}s`;
                metricWords.textContent = data.statistics.word_count;
                metricChars.textContent = data.statistics.char_count;
                
                // Show results panel
                stopLoadingAnimation();
                showPanel(resultsPanel);
                
                // Type text out with animations
                typeExtractedText(data.text);
            } else {
                throw new Error("Failed to process successfully.");
            }
        })
        .catch(error => {
            console.error('OCR Error:', error);
            stopLoadingAnimation();
            showPanel(uploadPanel);
            extractBtn.disabled = false;
            showToast(`Error: ${error.message}`, true);
        });
    });
    
    // Copy Text Control
    copyBtn.addEventListener('click', () => {
        const textToCopy = extractedTextarea.value;
        if (!textToCopy || textToCopy.startsWith('(No text found')) {
            showToast('No text available to copy.', true);
            return;
        }
        
        navigator.clipboard.writeText(textToCopy)
            .then(() => {
                showToast('Text copied to clipboard!');
            })
            .catch(err => {
                console.error('Clipboard error:', err);
                showToast('Failed to copy to clipboard.', true);
            });
    });
    
    // Download Text Control
    downloadBtn.addEventListener('click', () => {
        const textToDownload = extractedTextarea.value;
        if (!textToDownload || textToDownload.startsWith('(No text found')) {
            showToast('No text available to download.', true);
            return;
        }
        
        const blob = new Blob([textToDownload], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        // Use clean download naming matching original/processed context
        link.href = url;
        link.download = 'VisionText_OCR_Result.txt';
        
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast('Extracted text download triggered.');
    });
    
    // Back to upload view
    backBtn.addEventListener('click', () => {
        clearInterval(typingInterval);
        resetUploadState();
        showPanel(uploadPanel);
    });
});
