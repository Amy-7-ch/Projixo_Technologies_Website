# Projixo - Software Project Solutions

A premium, modern website for Projixo - a software-based project designing company.

## Features

- 🌙 Dark theme with glassmorphism design
- ✨ Smooth scroll-triggered animations
- 📱 Fully responsive (mobile, tablet, desktop)
- 📧 EmailJS integration for form submissions
- 🎨 Premium UI with neon accents
- ⚡ Fast loading and optimized
- ♿ Accessibility-friendly

## Setup Instructions

### 1. Clone or Download
Download all files and maintain the folder structure.

### 2. EmailJS Configuration
1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create an Email Service
3. Create two Email Templates:
   - **User Auto-Reply Template** (YOUR_TEMPLATE_ID_USER)
   - **Admin Notification Template** (YOUR_TEMPLATE_ID_ADMIN)
4. Replace placeholders in `script.js`:
   - `YOUR_PUBLIC_KEY`
   - `YOUR_SERVICE_ID`
   - `YOUR_TEMPLATE_ID_USER`
   - `YOUR_TEMPLATE_ID_ADMIN`

### 3. Deploy to GitHub Pages
1. Create a GitHub repository
2. Push all files
3. Go to Settings > Pages
4. Select main branch and save
5. Your site will be live at `https://username.github.io/repo-name`

## Email Template Variables

### User Template
- `to_name` - User's full name
- `to_email` - User's email
- `project_title` - Project title
- `message` - Thank you message

### Admin Template
- `from_name` - User's full name
- `from_email` - User's email
- `contact_number` - Phone number
- `organization` - Company/University
- `project_title` - Project title
- `project_description` - Full description
- `modifications` - Required modifications
- `comments` - Additional comments
- `submission_date` - Submission timestamp

## Customization

### Colors
Edit CSS variables in `style.css`:
```css
:root {
    --accent-blue: #00d4ff;
    --accent-cyan: #00ffcc;
    --accent-purple: #8b5cf6;
}# Projixo_Technologies_Website
