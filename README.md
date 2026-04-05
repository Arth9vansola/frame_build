# Dynamic Frame Builder

A React application that creates dynamic nested frame structures with automatic class naming and Selenium automation support.

## Features

✅ **Dynamic Frame Creation** - Create unlimited nested frames dynamically  
✅ **Automatic Class Naming** - Each frame gets unique CSS classes (frame-[id], wrapper-[id])  
✅ **Visual Hierarchy** - Color-coded borders for different nesting levels  
✅ **Add/Remove Functionality** - Buttons to add child frames and remove existing ones  
✅ **Frame Counter** - Real-time count of total frames  
✅ **Export Structure** - Export frame structure as JSON to console  
✅ **Responsive Design** - Works on desktop and tablet screens  
✅ **Selenium Ready** - Simple CSS selectors for automation testing  

## Frame Structure Example

```
Main Frame (root)
├── frame-1
│   ├── frame-2
│   └── frame-3
│       ├── frame-4
│       └── frame-5
└── frame-6
```

Each frame has:
- A `frame-[id]` class for the outer container
- A `wrapper-[id]` class for the inner wrapper
- Color-coded borders for visual distinction
- Its own add/remove buttons (except main frame)

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Install Dependencies

```bash
cd frame
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Deployment to Vercel

### Option A: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Confirm project directory
   - Link to your GitHub/GitLab account
   - Select a project or create a new one

### Option B: Using GitHub & Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Dynamic Frame Builder"
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Select your repository
   - Click "Deploy"

3. **Vercel automatically handles:**
   - Installing dependencies
   - Building the project
   - Deploying to production

### Deployment Environment Variables (if needed)

Add to Vercel dashboard:
1. Go to Project Settings → Environment Variables
2. Add any required variables (optional for this project)

## Using with Selenium Automation

All frames have predictable CSS classes for easy selection:

```python
# Example Selenium code
from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("your-vercel-url.vercel.app")

# Select specific frame
frame_1 = driver.find_element(By.CLASS_NAME, "frame-1")

# Select wrapper inside frame
wrapper_1 = driver.find_element(By.CLASS_NAME, "wrapper-1")

# Find add button inside a frame
add_button = driver.find_element(By.XPATH, 
    "//div[@class='frame-1']//button[text()='+ Add Child Frame']")
add_button.click()
```

## CSS Classes Reference

| Element | CSS Class | Example |
|---------|-----------|---------|
| Main frame | `frame-main` | `<div class="frame-main">` |
| Main wrapper | `wrapper-main` | `<div class="wrapper-main">` |
| Child frame n | `frame-[n]` | `<div class="frame-1">` |
| Child wrapper n | `wrapper-[n]` | `<div class="wrapper-1">` |

## Project Structure

```
frame/
├── src/
│   ├── components/
│   │   └── Frame.tsx          # Recursive frame component
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # React entry point
│   └── index.css              # Global styles with Tailwind
├── index.html                 # HTML template
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── vite.config.ts             # Vite configuration
├── tailwind.config.js         # Tailwind CSS config
├── postcss.config.js          # PostCSS config
├── vercel.json                # Vercel deployment config
└── .env                       # Environment variables
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Vercel** - Deployment platform

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint (if configured) |

## How to Use the App

1. **Add Main Frame Buttons**: Click "Add Frame to Main" to add frames to the root
2. **Add Nested Frames**: Click "+ Add Child Frame" on any frame to add children
3. **Remove Frames**: Click "Remove" on any child frame to delete it
4. **Export Structure**: Click "Export Structure" to see JSON in console
5. **Reset**: Click "Reset All" to start over

## Customization

### Change Frame Colors
Edit `Frame.tsx` - Modify the `borderColor` array:
```typescript
const borderColor = ['border-blue-500', 'border-purple-500', 'border-pink-500', ...]
```

### Change Default Styling
Edit Tailwind classes in `App.tsx` and `Frame.tsx`

### Add More Functionality
- Edit `App.tsx` to modify state management
- Extend `Frame.tsx` component for additional features

## Troubleshooting

**Problem**: Port 3000 already in use
```bash
npm run dev -- --port 3001
```

**Problem**: Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

**Problem**: Build fails
```bash
npm run build -- --debug
```

**Problem**: Vercel deployment fails
- Check that `vercel.json` exists
- Ensure `package.json` has correct build command
- Check build logs in Vercel dashboard

## Support for Selenium Automation

This app is specifically designed for test automation:
- ✓ Unique, predictable CSS class names
- ✓ Simple button selectors
- ✓ No complex JavaScript interactions
- ✓ JSON export for structure verification

## License

MIT

## Author

Created for dynamic frame building and test automation purposes.

---

**Next Steps After Setup:**
1. Run `npm install` to install dependencies
2. Run `npm run dev` to test locally
3. Create a GitHub repository and push your code
4. Deploy to Vercel using the deployment steps above
5. Share the Vercel URL with your Selenium automation scripts
