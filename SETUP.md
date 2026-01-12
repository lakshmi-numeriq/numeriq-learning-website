# Quick Setup Guide

## ⚡ Quick Start (5 minutes)

### 1. Add Your Logo
- ✅ Logo already added as `logo.jpeg`
- The website will automatically use your logo image

### 2. Add Google Form
1. Create your Google Form with these fields:
   - Student Name
   - Parent Name (optional)
   - Class
   - Current Maths Score (optional)
   - Contact Number
   - Email
   - Learning Goal

2. Get Form ID:
   - Open form → Click "Send" → Click link icon
   - Copy the ID (long string between `/d/` and `/viewform`)

3. Replace in `index.html`:
   - Find `YOUR_FORM_ID` (appears twice)
   - Replace with your actual form ID

### 3. Update Testimonials
- Open `index.html`
- Find section with class `testimonials-carousel`
- Replace placeholder testimonials with real ones from your Google Form responses
- Keep them anonymous (no names)

### 4. Update Contact Info
- In footer section, update:
  - Email: `info@numeriqlearning.com`
  - Phone: `+91 XXXXX XXXXX`

### 5. Test Locally
```bash
# Option 1: Python
python -m http.server 8000
# Then open http://localhost:8000

# Option 2: VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

## ✅ Pre-Launch Checklist

- [ ] Logo displays correctly
- [ ] Google Form loads and works
- [ ] All links work (YouTube, Instagram)
- [ ] Testimonials updated
- [ ] Contact info updated
- [ ] Tested on mobile device
- [ ] Tested on desktop browser
- [ ] All sections visible and styled correctly

## 🚀 Deploy

### GitHub Pages (Free)
1. Create GitHub repo
2. Upload files
3. Settings → Pages → Select main branch
4. Done! Site live at `username.github.io/repo-name`

### Netlify (Free & Easy)
1. Go to netlify.com
2. Drag & drop project folder
3. Done! Instant deployment

---

**Need help?** Check `README.md` for detailed instructions.

