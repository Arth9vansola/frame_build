# Quick Deployment Guide - Step by Step

## ⚡ QUICK START (5 minutes)

### Step 1: Install Dependencies
```bash
cd d:\frame
npm install
```

### Step 2: Test Locally
```bash
npm run dev
```
✓ App opens at http://localhost:3000
✓ Test all buttons work
✓ Try adding/removing frames

### Step 3: Build Production Files
```bash
npm run build
```
✓ Creates `dist/` folder with optimized build

### Step 4: Create GitHub Repository (Optional but Recommended)
```bash
# If not already a git repo
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Dynamic Frame Builder"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/frame.git
git branch -M main
git push -u origin main
```

### Step 5: Deploy to Vercel

#### Method 1: Using Vercel CLI (Easiest)
```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project directory
cd d:\frame
vercel
```

Follow prompts:
- Confirm project details
- Link GitHub account when asked
- Choose project settings
- Deploy!

Your site will be live at: `https://dynamic-frame-builder.vercel.app` (or custom URL)

#### Method 2: Using Vercel Dashboard
1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Vercel auto-detects React + Vite settings
7. Your site is deployed! ✓

#### Method 3: Import as Project (No GitHub needed)
1. Go to https://vercel.com/new
2. Click "Continue with GitHub"
3. Click "Other Git Repository"
4. Paste your GitHub repo URL
5. Select settings
6. Deploy!

---

## 🔍 Verification Checklist

After deployment, verify everything works:

- [ ] Site loads without errors
- [ ] Can add frames (click "+ Add Frame to Main")
- [ ] Can add child frames (click "+ Add Child Frame")
- [ ] Can remove frames (click "Remove")
- [ ] Can export structure (check browser console)
- [ ] Can reset all frames
- [ ] CSS classes are correct (inspect frame elements)

---

## 📱 Selenium Test Script Template

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
import time

# Initialize driver
driver = webdriver.Chrome()

# Navigate to deployed site
driver.get("https://your-deployed-url.vercel.app")

# Wait for page to load
time.sleep(2)

# Add frame to main
add_button = driver.find_element(By.XPATH, "//button[contains(text(), 'Add Frame to Main')]")
add_button.click()
time.sleep(1)

# Verify frame was added
frame_1 = driver.find_element(By.CLASS_NAME, "frame-frame-1")
assert frame_1 is not None, "Frame 1 not found!"

# Add child to frame-1
child_button = driver.find_element(By.XPATH, "//div[@class='frame-frame-1']//button[contains(text(), 'Add Child Frame')]")
child_button.click()
time.sleep(1)

# Verify child frame was added
child_frame = driver.find_element(By.CLASS_NAME, "frame-frame-2")
assert child_frame is not None, "Child frame not found!"

print("✓ All tests passed!")

driver.quit()
```

---

## 🚀 Advanced: Custom Domain (Optional)

1. Go to Vercel Project Settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS setup instructions
5. Your site will be at: https://yourdomain.com

---

## 📊 Environment Variables (If Needed)

Create a `.env.local` file or add via Vercel Dashboard:

```env
# Example - not needed for this project
VITE_API_URL=https://api.example.com
```

---

## 🔧 Troubleshooting Deployment

### Issue: Build fails on Vercel
**Solution:**
- Check build logs in Vercel dashboard
- Ensure all files are committed to GitHub
- Try building locally: `npm run build`

### Issue: Site shows blank page
**Solution:**
- Clear browser cache
- Check console errors (F12)
- Verify `vercel.json` is present

### Issue: Frames not showing CSS classes correctly
**Solution:**
- Rebuild: `npm run build`
- Redeploy via Vercel dashboard
- Clear browser cache (Ctrl+Shift+Delete)

### Issue: Port 3000 occupied when running locally
**Solution:**
```bash
# Use different port
npm run dev -- --port 3001
```

---

## 📝 Post-Deployment

### Update Code and Redeploy
```bash
# Make changes to code
# Commit changes
git add .
git commit -m "Update: Description of changes"
git push origin main

# Vercel automatically redeploys! ✓
```

### Monitor Deployments
1. Go to Vercel dashboard
2. Click your project
3. View deployment history
4. Check logs if needed

---

## ✅ You're Done!

Your Dynamic Frame Builder is now live and ready for Selenium automation!

**Deployed URL:** Share this with your QA team for testing

**Local Development:** Run `npm run dev` anytime to develop locally

**Need Help?** Check README.md or Vercel docs at https://vercel.com/docs
