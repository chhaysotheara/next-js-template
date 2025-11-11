# Next.js Mantisy Template

A production-ready Next.js 16 template with TypeScript, Tailwind CSS v4, Zustand, React Compiler, and comprehensive testing setup.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## ✨ Features

- ⚡ Next.js 16 with App Router & Turbopack
- 🎨 Tailwind CSS v4 with dark mode
- 📦 Zustand for state management
- 🧪 Jest & Playwright for testing
- 🔧 ESLint & Prettier (Flat Config)
- 🎣 Husky & lint-staged for git hooks
- 📝 TypeScript with strict mode
- 🌐 API integration examples
- 🚀 React Compiler enabled

## 📚 Documentation

See the full [README.md](./README.md) for comprehensive documentation.

## 🛠️ First Steps After Using This Template

1. Update `package.json`:
   - Change `name` field
   - Update `version` to `0.1.0` or `1.0.0`
   - Update repository URL
2. Update `README.md`:
   - Replace template URLs with your repository
   - Customize the description
3. Configure your API:
   - Update `API_BASE_URL` in `src/lib/api.ts`
   - Add environment variables in `.env.local`

4. Remove example features (optional):
   - Delete `src/components/dashboard/PostsList.tsx`
   - Delete `src/store/postsStore.ts`
   - Remove Posts API code from `src/lib/api.ts`

5. Start building your features! 🎉
