# Numeriq Learning - Website

A modern, responsive, SEO-friendly website for Numeriq Learning - an online Mathematics coaching brand specializing in CBSE Class 10 Mathematics.

## 🚀 Features

- **Fully Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **SEO Optimized** - Meta tags, structured data, and semantic HTML
- **Modern UI/UX** - Clean, professional design with blue/indigo color palette
- **Interactive Elements** - Smooth scrolling, testimonials carousel, animated sections
- **Lead Generation** - Integrated Google Form for enquiries
- **Social Media Integration** - YouTube and Instagram links
- **Fast Loading** - Optimized code and assets

## 📁 File Structure

```
numeriq-cursor/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── logo.png           # Brand logo (to be added)
└── README.md          # This file
```

## 🛠️ Setup Instructions

### 1. Add Your Logo

Replace `logo.png` with your actual logo image:
- Download your logo from YouTube or Instagram profile
- Optimize it for web (recommended: PNG format, transparent background)
- Recommended size: 200-300px width
- Save it as `logo.png` in the root directory

### 2. Configure Google Form

1. Create your Google Form with the following fields:
   - Student Name (required)
   - Parent Name (optional)
   - Class (required)
   - Current Maths Score (optional)
   - Contact Number (required)
   - Email (required)
   - Learning Goal (required)

2. Get your Form ID:
   - Open your Google Form
   - Click "Send" button
   - Click the link icon
   - Copy the form ID from the URL (the long string after `/d/` and before `/viewform`)

3. Update `index.html`:
   - Find the line with `YOUR_FORM_ID` in the enquiry section
   - Replace `YOUR_FORM_ID` with your actual form ID (appears twice)

### 3. Update Testimonials

The testimonials section currently has placeholder content. To add real testimonials:

1. Extract feedback from your Google Form responses
2. Update the testimonial cards in `index.html` (look for `.testimonial-card` elements)
3. Keep feedback anonymous (no student names)
4. Highlight: score improvement, confidence boost, teaching clarity

### 4. Update Contact Information

In the footer section, update:
- Email address
- Phone number

### 5. Customize Content (Optional)

Feel free to customize:
- Statistics in the hero section
- Course details
- Feature descriptions
- Any other content to match your brand voice

## 🌐 Deployment

### Option 1: GitHub Pages (Free)

1. Create a GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select main branch and save
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Free)

1. Go to [Netlify](https://www.netlify.com)
2. Drag and drop your project folder
3. Your site will be live instantly

### Option 3: Traditional Web Hosting

1. Upload all files via FTP to your web hosting
2. Ensure `index.html` is in the root directory
3. Your site will be live at your domain

## 📱 Testing Checklist

- [ ] Logo displays correctly in header and footer
- [ ] All navigation links work smoothly
- [ ] Google Form loads and submits correctly
- [ ] Testimonials carousel works (auto-play and manual navigation)
- [ ] All social media links open correctly
- [ ] Website is responsive on mobile devices
- [ ] All sections are visible and properly styled
- [ ] Smooth scrolling works for anchor links
- [ ] Mobile menu works correctly

## 🎨 Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2563eb;      /* Main blue */
    --primary-dark: #1e40af;       /* Darker blue */
    --secondary-color: #4f46e5;    /* Indigo */
    --accent-color: #fbbf24;       /* Yellow accent */
}
```

### Fonts

The website uses:
- **Poppins** for headings
- **Inter** for body text

To change fonts, update the Google Fonts link in `index.html` and CSS variables.

## 📞 Support

For questions or issues, please contact:
- Email: info@numeriqlearning.com
- YouTube: [@numeriq.learning](https://www.youtube.com/@numeriq.learning)
- Instagram: [@numeriq.learning](https://www.instagram.com/numeriq.learning/)

## 📄 License

© 2024 Numeriq Learning. All rights reserved.

---

**Built with ❤️ for Numeriq Learning**

