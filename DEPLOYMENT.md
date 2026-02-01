# 🚀 GitHub Deployment Guide

This guide will help you push your Valentine's Day proposal webpage to GitHub and deploy it using GitHub Pages.

## Prerequisites

- Git installed on your computer ([Download Git](https://git-scm.com/downloads))
- A GitHub account ([Sign up](https://github.com/join))

## Step-by-Step Instructions

### 1. Initialize Local Git Repository

Open your terminal/command prompt and navigate to your project folder:

```bash
cd /path/to/valentine-proposal
```

Initialize Git:

```bash
git init
```

### 2. Add All Files to Git

```bash
git add .
```

### 3. Make Your First Commit

```bash
git commit -m "Initial commit: Valentine's Day proposal webpage"
```

### 4. Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Name it: `valentine-proposal` (or any name you prefer)
5. **Do NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

### 5. Link Local Repository to GitHub

Copy the repository URL from GitHub (should look like: `https://github.com/yourusername/valentine-proposal.git`)

Then run:

```bash
git remote add origin https://github.com/yourusername/valentine-proposal.git
```

### 6. Push Your Code to GitHub

For the first push:

```bash
git branch -M main
git push -u origin main
```

For future updates, just use:

```bash
git push
```

### 7. Enable GitHub Pages (Deploy Your Website)

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll down and click **"Pages"** in the left sidebar
4. Under **"Source"**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **"Save"**

Your site will be published at:
```
https://yourusername.github.io/valentine-proposal/
```

**Note**: It may take a few minutes for the site to become available.

## 🔄 Making Updates

When you make changes to your files:

```bash
# Stage changes
git add .

# Commit with a descriptive message
git commit -m "Update: Describe what you changed"

# Push to GitHub
git push
```

GitHub Pages will automatically rebuild and deploy your changes!

## 📱 Sharing Your Valentine Proposal

Once deployed, you can share the link:
```
https://yourusername.github.io/valentine-proposal/
```

### Make it Memorable:

1. **Customize the URL**: Rename your repository to something personal
2. **Custom Domain** (Optional): Add a custom domain in GitHub Pages settings
3. **QR Code**: Generate a QR code linking to your page
4. **Social Sharing**: The page is optimized for sharing on social media

## 🛠️ Troubleshooting

### Issue: "Remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/yourusername/valentine-proposal.git
```

### Issue: Page not showing after deployment

- Wait 5-10 minutes for GitHub Pages to build
- Check Settings → Pages to ensure it's enabled
- Verify the branch and folder are correct
- Clear your browser cache

### Issue: 404 Error

- Ensure `index.html` is in the root directory
- Check that the repository is public
- Verify GitHub Pages is enabled in settings

## 🎨 Optional Enhancements

### Add a Custom Domain

1. Buy a domain (e.g., from Namecheap, Google Domains)
2. Create a file named `CNAME` in your repository:
   ```
   yourdomain.com
   ```
3. Configure DNS settings with your domain provider
4. Add the custom domain in GitHub Pages settings

### Add Google Analytics

Add this before `</head>` in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 📊 Quick Command Reference

```bash
# Check status
git status

# View commit history
git log --oneline

# See remote repository
git remote -v

# Pull latest changes
git pull

# Create a new branch
git checkout -b new-feature

# Switch branches
git checkout main
```

## ✨ You're All Set!

Your Valentine's Day proposal is now live on the internet! Share it with your special someone and make their day! 💘

---

**Need Help?** Check out [GitHub's Documentation](https://docs.github.com/en/pages) or open an issue in this repository.
