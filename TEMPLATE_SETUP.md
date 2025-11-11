# How to Set Up This Repository as a GitHub Template

Follow these steps to make this repository available as a template on GitHub:

## 1. Push to GitHub

If you haven't already:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Next.js Mantisy template"

# Add remote (replace with your GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/nextjs-pro-template.git

# Push to GitHub
git push -u origin main
```

## 2. Enable Template Repository

1. Go to your repository on GitHub
2. Click **Settings** (top right of the repository page)
3. Scroll down to the **"Template repository"** section
4. Check the box ✅ **"Template repository"**
5. Click **Save**

## 3. Using the Template

Once enabled, anyone (including you) can create new projects from this template:

### Via GitHub UI:

1. Go to the template repository
2. Click the green **"Use this template"** button
3. Select **"Create a new repository"**
4. Fill in the repository name and details
5. Click **"Create repository"**

### Via GitHub CLI:

```bash
gh repo create my-new-project --template YOUR_USERNAME/nextjs-pro-template --private
cd my-new-project
npm install
npm run dev
```

### Via Manual Clone:

```bash
git clone https://github.com/YOUR_USERNAME/nextjs-pro-template.git my-new-project
cd my-new-project
./setup-template.sh
```

## 4. First Time Setup (for users of your template)

After creating a new repository from this template, users should:

1. **Run the setup script:**
   ```bash
   chmod +x setup-template.sh
   ./setup-template.sh
   ```
2. **Or manually update:**
   - `package.json` - Change project name
   - `README.md` - Update repository URLs
   - `src/lib/api.ts` - Update API_BASE_URL
   - Create `.env.local` for environment variables

## 5. Template Maintenance

Keep your template up to date:

```bash
# Update dependencies
npm update

# Check for outdated packages
npm outdated

# Update major versions carefully
npm install next@latest react@latest react-dom@latest
```

## Optional: Add Template Tags

Make your template more discoverable by adding topics on GitHub:

1. Go to repository homepage
2. Click the ⚙️ gear icon next to "About"
3. Add topics like:
   - `nextjs-template`
   - `typescript-template`
   - `tailwindcss`
   - `zustand`
   - `react-template`
   - `professional-template`

Your template is now ready to use! 🎉
