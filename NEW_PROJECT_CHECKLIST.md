# ✅ New Project Checklist

After creating a new project from this template, follow this checklist:

## Initial Setup

- [ ] Clone or create repository from template
- [ ] Run `npm install` to install dependencies
- [ ] Run `npm run dev` to verify setup works

## Project Configuration

- [ ] Update `package.json`:
  - [ ] Change `"name"` to your project name
  - [ ] Update `"version"` (e.g., `"1.0.0"`)
  - [ ] Add `"description"`
  - [ ] Update `"repository"` URL
  - [ ] Update `"author"` field
- [ ] Update `README.md`:
  - [ ] Replace `[YOUR_REPO_URL]` with actual repository URL
  - [ ] Customize project description
  - [ ] Update features list if you add/remove any
  - [ ] Add project-specific documentation

- [ ] Configure Environment Variables:
  - [ ] Copy `.env.example` to `.env.local`
  - [ ] Fill in actual values in `.env.local`
  - [ ] Update `src/lib/api.ts` with your `API_BASE_URL`

## Git Configuration

- [ ] Update `.gitignore` if needed
- [ ] Create initial commit: `git commit -m "Initial commit"`
- [ ] Add remote: `git remote add origin <your-repo-url>`
- [ ] Push to remote: `git push -u origin main`

## Optional Cleanup

If you don't need the example features:

- [ ] Delete example Posts feature:
  - [ ] Remove `src/components/dashboard/PostsList.tsx`
  - [ ] Remove `src/store/postsStore.ts`
  - [ ] Clean up `src/lib/api.ts` (remove Posts-related code)
  - [ ] Remove PostsList import from `src/app/page.tsx`

- [ ] Remove template documentation:
  - [ ] Delete `TEMPLATE_SETUP.md`
  - [ ] Delete `NEW_PROJECT_CHECKLIST.md` (this file)
  - [ ] Delete `setup-template.sh`
  - [ ] Delete `.github/TEMPLATE.md`

## VS Code Setup

- [ ] Install recommended extensions (VS Code will prompt)
- [ ] Verify ESLint and Prettier are working
- [ ] Check Tailwind IntelliSense is active

## Testing Setup

- [ ] Run `npm run test:unit` to verify Jest works
- [ ] Run `npm run test:e2e` to verify Playwright works
- [ ] Write your first test

## Verify Everything Works

- [ ] Run `npm run dev` - Development server starts
- [ ] Run `npm run build` - Production build succeeds
- [ ] Run `npm run lint` - No linting errors
- [ ] Try making a commit - Husky hooks run successfully
- [ ] Test dark mode toggle works
- [ ] Verify hot reload works when editing files

## Start Building

- [ ] Create your first feature using the workflow in README.md
- [ ] Set up your API endpoints
- [ ] Design your components
- [ ] Write tests for your features

## Docker Setup (Optional)

- [ ] Test Docker development setup: `docker-compose up app-dev`
- [ ] Verify hot reload works in Docker
- [ ] Test production build: `docker-compose --profile production up app`
- [ ] Review [DOCKER.md](./DOCKER.md) for deployment options
- [ ] Configure database/redis if needed (uncomment in docker-compose.yml)

## Deployment (when ready)

- [ ] Choose hosting platform (Vercel, Netlify, Docker-based, etc.)
- [ ] Set up environment variables on hosting platform
- [ ] Configure custom domain (optional)
- [ ] Set up CI/CD pipeline (optional)
- [ ] If using Docker: Push image to container registry

---

**Need Help?**

- Review the comprehensive workflow guide in README.md
- Check example implementations in the template
- Refer to Next.js documentation: https://nextjs.org/docs

Happy coding! 🚀
