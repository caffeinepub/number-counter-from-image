# Number Counter from Image

## Current State
New project with empty backend and no frontend components.

## Requested Changes (Diff)

### Add
- Image upload interface where users can upload or drag-and-drop an image
- AI-powered number detection: analyze the uploaded image and extract/count all numeric values present
- Results panel showing each detected number and the total count
- Visual feedback during processing (loading state)

### Modify
- N/A

### Remove
- N/A

## Implementation Plan

1. **Backend (Motoko):**
   - Integrate HTTP outcall to an AI vision/OCR service to process uploaded images and extract numbers
   - Expose an API endpoint that accepts image data and returns detected numbers and their count

2. **Frontend:**
   - Hero landing section with app description
   - Image upload card with drag-and-drop support
   - Results card listing all detected numbers and total count
   - "How It Works" 3-step section
   - Clean SaaS-style design matching design preview
