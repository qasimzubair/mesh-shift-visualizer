# Deployment Guide for Mesh Circular Shift Visualizer

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new public repository named: `mesh-shift-visualizer`
3. Do NOT initialize with README (we already have one)

## Step 2: Push to GitHub

From the project directory, run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/mesh-shift-visualizer.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 3: Deploy on Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com and sign up/login
 "Project"
3. Select "Import Git Repository"
4. Paste: `https://github.com/YOUR_USERNAME/mesh-shift-visualizer`
5. Click "Import"
6. Vercel will auto-detect React app settings
7. Click "Deploy"

### Option B: Using Vercel CLI

1. Install Vercel CLI: `npm i -g vercel`
2. From project directory: `vercel`
3. Follow the prompts
4. Link to existing project if prompted

## Step 4: Verify Deployment

After deployment, you'll get a live URL like:
`https://mesh-shift-visualizer.vercel.app`

Visit the URL to test the application!

## Environment Configuration

The vercel.json file handles:
- Build command: `npm run build`
- Output directory: `build/`
- Environment variables

No additional configuration needed!

## GitHub URLs for Reference

- Repository: https://github.com/qasimzubair/mesh-shift-visualizer
- Live App: https://mesh-shift-visualizer.vercel.app

---

For troubleshooting, check Vercel dashboard logs.
