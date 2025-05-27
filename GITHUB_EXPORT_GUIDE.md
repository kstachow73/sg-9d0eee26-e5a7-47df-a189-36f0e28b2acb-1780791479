
# Complete GitHub Export Guide

Follow these detailed steps to export your A Healthier You Counseling website to GitHub.

## 📋 Prerequisites

Before starting, ensure you have:
- [ ] GitHub account created
- [ ] Git installed on your computer
- [ ] Access to your project files
- [ ] Supabase project credentials

## 🚀 Step-by-Step Export Process

### Step 1: Create GitHub Repository

1. **Go to GitHub.com and sign in**
2. **Click the "+" icon** in the top right corner
3. **Select "New repository"**
4. **Fill in repository details:**
   - Repository name: `a-healthier-you-counseling-website`
   - Description: `Professional mental health therapy website for A Healthier You Counseling Center`
   - Set to **Private** (recommended for business websites)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. **Click "Create repository"**

### Step 2: Download Your Project Files

**Option A: Using Softgen Interface**
1. Look for "Export Project" or "Download" button in Softgen
2. Download as ZIP file
3. Extract to a folder on your computer

**Option B: Manual File Copy**
1. Use the code editor in Softgen to copy all files
2. Create local folder structure matching the project
3. Copy each file manually

### Step 3: Prepare Local Environment

1. **Open Terminal/Command Prompt**
2. **Navigate to your project folder:**
   ```bash
   cd path/to/your/project/folder
   ```

3. **Initialize Git repository:**
   ```bash
   git init
   ```

4. **Add GitHub remote:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/a-healthier-you-counseling-website.git
   ```
   *Replace YOUR_USERNAME with your actual GitHub username*

### Step 4: Configure Environment Variables

1. **Copy `.env.example` to `.env.local`:**
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local` with your actual values:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_actual_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_supabase_key
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```

3. **Verify `.env.local` is in `.gitignore`** (it should be already)

### Step 5: Commit and Push to GitHub

1. **Add all files to Git:**
   ```bash
   git add .
   ```

2. **Create initial commit:**
   ```bash
   git commit -m "Initial commit: A Healthier You Counseling website

   - Complete Next.js 14 therapy website
   - Supabase integration for backend
   - 100+ React components
   - SEO optimized with schema markup
   - WCAG 2.1 AA accessibility compliant
   - Mobile-responsive design
   - Interactive chatbot
   - Mental health assessments
   - Online scheduling integration
   - LGBTQ+ affirming content"
   ```

3. **Set main branch:**
   ```bash
   git branch -M main
   ```

4. **Push to GitHub:**
   ```bash
   git push -u origin main
   ```

### Step 6: Verify Upload

1. **Go to your GitHub repository**
2. **Check that all files are present:**
   - src/ folder with all components
   - pages/ folder with all pages
   - public/ folder with assets
   - Configuration files (package.json, next.config.mjs, etc.)
   - Documentation files (README.md, DEPLOYMENT.md)

3. **Verify file count:** You should see 200+ files

## 🔧 Post-Upload Configuration

### Update Repository Settings

1. **Go to repository Settings**
2. **Under "General" → "Features":**
   - Enable Issues (for bug tracking)
   - Enable Projects (for project management)
   - Enable Wiki (for documentation)

3. **Under "Security":**
   - Enable Dependabot alerts
   - Enable Dependabot security updates

### Set Up Branch Protection

1. **Go to Settings → Branches**
2. **Add rule for main branch:**
   - Require pull request reviews
   - Require status checks to pass
   - Restrict pushes to main branch

### Add Collaborators (Optional)

1. **Go to Settings → Collaborators**
2. **Add team members or developers**
3. **Set appropriate permissions**

## 🚀 Deploy to Production

### Option 1: Vercel (Recommended)

1. **Go to vercel.com**
2. **Click "New Project"**
3. **Import from GitHub**
4. **Select your repository**
5. **Add environment variables:**
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - NEXT_PUBLIC_SITE_URL
6. **Deploy**

### Option 2: Netlify

1. **Go to netlify.com**
2. **Click "New site from Git"**
3. **Connect to GitHub**
4. **Select your repository**
5. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
6. **Add environment variables**
7. **Deploy**

## 📊 Repository Management

### Regular Maintenance

1. **Keep dependencies updated:**
   ```bash
   npm update
   git add package*.json
   git commit -m "Update dependencies"
   git push
   ```

2. **Regular backups:**
   - GitHub automatically backs up your code
   - Consider additional backups for important data

3. **Security updates:**
   - Monitor Dependabot alerts
   - Update vulnerable packages promptly

### Development Workflow

1. **Create feature branches:**
   ```bash
   git checkout -b feature/new-feature
   ```

2. **Make changes and commit:**
   ```bash
   git add .
   git commit -m "Add new feature"
   ```

3. **Push and create pull request:**
   ```bash
   git push origin feature/new-feature
   ```

4. **Merge via GitHub interface**

## 🆘 Troubleshooting

### Common Issues

**Large file errors:**
- Remove large files from git history
- Use Git LFS for large assets

**Permission denied:**
- Check SSH keys or use HTTPS
- Verify repository permissions

**Merge conflicts:**
- Use `git status` to see conflicts
- Resolve manually and commit

### Getting Help

- GitHub Documentation: docs.github.com
- Git Documentation: git-scm.com/doc
- Contact support if needed

## ✅ Success Checklist

- [ ] Repository created on GitHub
- [ ] All project files uploaded
- [ ] Environment variables configured
- [ ] README.md displays correctly
- [ ] Repository is properly organized
- [ ] Deployment successful
- [ ] Website is live and functional

Congratulations! Your A Healthier You Counseling website is now on GitHub and ready for professional development and deployment.
