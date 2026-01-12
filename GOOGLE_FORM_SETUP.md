# Google Form Setup Guide for Numeriq Learning

## Step-by-Step Instructions

### Step 1: Create a New Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Sign in with your Google account
3. Click **"Blank"** to create a new form
4. Name your form: **"Numeriq Learning - Tuition Enquiry"**

### Step 2: Add Form Fields

Add the following fields in order:

#### Field 1: Student Name
- Click **"+ Add question"**
- Question: `Student Name *`
- Type: **Short answer**
- Toggle **"Required"** ON ✓

#### Field 2: Parent Name (Optional)
- Click **"+ Add question"**
- Question: `Parent Name`
- Type: **Short answer**
- Toggle **"Required"** OFF (leave it optional)

#### Field 3: Class
- Click **"+ Add question"**
- Question: `Class *`
- Type: **Dropdown** or **Multiple choice**
- Options:
  - Class 9
  - Class 10
  - Class 11
  - Class 12
  - Other
- Toggle **"Required"** ON ✓

#### Field 4: Current Maths Score (Optional)
- Click **"+ Add question"**
- Question: `Current Maths Score (Percentage)`
- Type: **Short answer**
- Add description: `e.g., 65%, 75%, etc.`
- Toggle **"Required"** OFF (leave it optional)

#### Field 5: Contact Number
- Click **"+ Add question"**
- Question: `Contact Number *`
- Type: **Short answer**
- Add validation: **Number** and **Length** (10 digits)
- Toggle **"Required"** ON ✓

#### Field 6: Email
- Click **"+ Add question"**
- Question: `Email Address *`
- Type: **Short answer**
- Add validation: **Email address**
- Toggle **"Required"** ON ✓

#### Field 7: Learning Goal
- Click **"+ Add question"**
- Question: `What is your learning goal? *`
- Type: **Multiple choice** or **Checkboxes**
- Options:
  - Boost my maths score
  - Strengthen fundamentals
  - Overcome fear of maths
  - Improve speed and accuracy
  - Build confidence
  - Prepare for board exams
  - Other
- Toggle **"Required"** ON ✓

#### Field 8: Additional Message (Optional)
- Click **"+ Add question"**
- Question: `Any additional information or questions?`
- Type: **Paragraph**
- Toggle **"Required"** OFF (leave it optional)

### Step 3: Customize Form Appearance

1. Click the **palette icon** (🎨) at the top right
2. Choose colors that match your brand (blue/teal theme)
3. Or upload a header image (your logo)
4. Click **"Done"**

### Step 4: Configure Form Settings

1. Click the **Settings icon** (⚙️) at the top right
2. Under **"Responses"**:
   - ✓ Check **"Collect email addresses"** (optional)
   - ✓ Check **"Send respondents a copy of their response"** (optional)
3. Under **"Presentation"**:
   - ✓ Check **"Show progress bar"**
   - ✓ Check **"Shuffle question order"** (OFF - keep questions in order)
4. Click **"Save"**

### Step 5: Get Your Form Link and ID

#### Option A: Get Form Link (for testing)
1. Click **"Send"** button (top right)
2. Click the **link icon** (🔗)
3. Copy the full URL
4. This is your form link: `https://docs.google.com/forms/d/e/FORM_ID/viewform`

#### Option B: Get Form ID (for embedding)
1. From the form link above, copy the **FORM_ID**
   - It's the long string between `/d/e/` and `/viewform`
   - Example: If link is `https://docs.google.com/forms/d/e/1FAIpQLSdXyZ123abc/viewform`
   - Then FORM_ID is: `1FAIpQLSdXyZ123abc`

### Step 6: Test Your Form

1. Open the form link in an incognito/private window
2. Fill out all fields
3. Submit the form
4. Check your Google Sheets (responses will be saved automatically)

### Step 7: Share Form Link with Developer

Once you have your form ID, share it with me and I'll update the website!

**What to share:**
- Your Form ID: `_________________`
- Or your full form link: `_________________`

---

## Quick Reference: Form Fields Summary

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Student Name | Short answer | Yes | - |
| Parent Name | Short answer | No | - |
| Class | Dropdown | Yes | - |
| Current Maths Score | Short answer | No | Number |
| Contact Number | Short answer | Yes | Number, 10 digits |
| Email | Short answer | Yes | Email |
| Learning Goal | Multiple choice | Yes | - |
| Additional Message | Paragraph | No | - |

---

## After Form is Created

Once you share your Form ID, I will:
1. Update the iframe embed code in `index.html`
2. Update the fallback link
3. Test that the form loads correctly
4. Ensure it's mobile-responsive

**Ready to share your Form ID?** Just paste it here and I'll integrate it into your website!

