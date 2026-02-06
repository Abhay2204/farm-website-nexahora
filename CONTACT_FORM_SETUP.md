# Contact Form Setup Instructions

## Overview
I've successfully added a premium contact form section to your home page and updated both the home page and contact page forms to work with Google Sheets. Both forms will save data to the same Google Sheet.

## What's Been Added

### 1. Home Page Contact Form
- **Location**: Added before the map section on `index.html`
- **Design Features**:
  - Glassmorphism effect with backdrop blur
  - Animated gradient border
  - Smooth hover and focus animations
  - Responsive design for mobile devices
  - Premium button with shine effect

### 2. Form Fields (Both Forms)
- First Name (required)
- Last Name (required)
- Email Address (required)
- Phone Number (required)
- Subject (required dropdown)
- Message (required textarea)

### 3. Updated Files
- ✅ `index.html` - Added contact form section with premium styling
- ✅ `contact.html` - Updated form submission JavaScript
- ✅ `google_script.js` - Updated to handle new fields

## Google Apps Script Setup

### Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Milapam Contact Form Submissions" (or any name you prefer)
4. Add these column headers in Row 1:
   - A1: ID
   - B1: Date
   - C1: Time
   - D1: First Name
   - E1: Last Name
   - F1: Email
   - G1: Phone
   - H1: Subject
   - I1: Message
   - J1: Source

### Step 2: Create Google Apps Script
1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code
3. Copy the entire content from `google_script.js` file
4. Paste it into the Apps Script editor
5. Click **Save** (💾 icon)
6. Name your project (e.g., "Contact Form Handler")

### Step 3: Deploy as Web App
1. Click **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Fill in the details:
   - **Description**: Contact Form Handler
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. **IMPORTANT**: Copy the **Web app URL** that appears
   - It will look like: `https://script.google.com/macros/s/AKfycby.../exec`

### Step 4: Update Your Website Files
1. Open `index.html`
2. Find this line (around line 1574):
   ```javascript
   const response = await fetch('YOUR_GOOGLE_SCRIPT_URL', {
   ```
3. Replace `'YOUR_GOOGLE_SCRIPT_URL'` with your actual URL:
   ```javascript
   const response = await fetch('https://script.google.com/macros/s/YOUR_ACTUAL_URL/exec', {
   ```

4. Open `contact.html`
5. Find the same line (around line 1093):
   ```javascript
   const response = await fetch('YOUR_GOOGLE_SCRIPT_URL', {
   ```
6. Replace with the same URL

### Step 5: Test Your Forms
1. Open your website in a browser
2. Fill out the contact form on the home page
3. Submit the form
4. Check your Google Sheet - you should see a new row with the data
5. Test the contact page form as well

## Features

### Visual Design
- **Gradient Background**: Soft blue gradient with texture overlay
- **Glassmorphism Card**: Semi-transparent white card with blur effect
- **Animated Border**: Gradient border that shifts colors
- **Smooth Animations**: All inputs have smooth focus animations
- **Premium Button**: Gradient button with hover effects and shine animation

### User Experience
- **Loading States**: Button shows "Sending..." during submission
- **Success Feedback**: Green checkmark and success message
- **Error Handling**: Red error message if submission fails
- **Auto-reset**: Form clears after successful submission
- **Responsive**: Fully responsive on mobile devices

### Data Tracking
- Both forms save to the same Google Sheet
- Each submission includes a "Source" field to identify which page it came from:
  - "Home Page" - from index.html
  - "Contact Page" - from contact.html
- Unique ID for each submission
- Date and time stamps

## Customization

### Change Colors
Edit the CSS variables in `index.html` (lines 15-26):
```css
:root {
    --color-green: #155F3F;
    --color-dark-green: #0F4C32;
    --color-gold: #c9932b;
    /* ... */
}
```

### Modify Form Fields
To add or remove fields:
1. Update the HTML form in `index.html`
2. Update the JavaScript formData object
3. Update `google_script.js` to include the new field
4. Add corresponding column in Google Sheet

## Troubleshooting

### Form not submitting?
- Check browser console for errors (F12)
- Verify the Google Script URL is correct
- Ensure Google Apps Script is deployed as "Anyone" can access

### Data not appearing in Google Sheet?
- Check if the sheet has the correct column headers
- Verify the Apps Script has permission to access the sheet
- Check the Apps Script execution logs

### Mobile display issues?
- Clear browser cache
- Test on different devices
- Check responsive CSS (lines 1000-1020 in index.html)

## Support
If you need to make changes or encounter issues, please let me know!

---
**Created**: February 2, 2026
**Last Updated**: February 2, 2026
