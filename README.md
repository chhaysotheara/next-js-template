# 🚀 Next.js Mantisy Template

A modern, high-performance Next.js project template pre-configured with industry-leading tools for rapid development, code quality, and testing.

## ✨ Tech Stack Overview

| Category         | Tool                                       | Description                                                                                                                             |
| :--------------- | :----------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework**    | **Next.js 16**                             | The React framework for production, utilizing the **App Router** for Server-Side Rendering (**SSR**) and a flexible rendering strategy. |
| **Language**     | **TypeScript**                             | Adds strong typing and better tooling, drastically reducing runtime errors.                                                             |
| **Styling**      | **Tailwind CSS**                           | A utility-first CSS framework for building custom designs rapidly and efficiently.                                                      |
| **Bundling**     | **Turbopack**                              | The successor to Webpack, written in Rust for significantly faster development and build times.                                         |
| **Performance**  | **React Compiler**                         | Automatically memoizes components and hooks to reduce unnecessary re-renders with zero manual code changes.                             |
| **State**        | **Zustand** & **React Context**            | **Zustand** for scalable, high-performance global state; **Context** for infrequent data like theming/auth status.                      |
| **Unit Testing** | **Jest** & **React Testing Library (RTL)** | **Jest** as the test runner; **RTL** for testing components from the user's perspective.                                                |
| **E2E Testing**  | **Playwright**                             | A powerful tool for End-to-End testing across Chromium, Firefox, and WebKit.                                                            |
| **Code Quality** | **ESLint** & **Prettier**                  | **ESLint** for catching code errors (using the modern **Flat Config** format); **Prettier** for automatic, consistent code formatting.  |
| **Git Hooks**    | **Husky** & **lint-staged**                | Enforces quality by automatically running linting and formatting only on staged files **before** every commit.                          |
| **Docker**       | **Multi-stage Dockerfile**                 | Production-ready containerization with optimized ~150MB images and Docker Compose for local development.                                |

---

## 💻 Getting Started

### Using This Template

There are **three ways** to use this template for a new project:

#### Option 1: GitHub Template (Recommended)

If this repository is on GitHub:

1. **Click "Use this template"** button at the top of the repository
2. Choose "Create a new repository"
3. Name your new project and click "Create repository"
4. Clone your new repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_NEW_PROJECT.git
   cd YOUR_NEW_PROJECT
   npm install
   npm run dev
   ```

#### Option 2: Clone and Reinitialize

Clone this template and start fresh:

```bash
# Clone the template
git clone [TEMPLATE_REPO_URL] my-new-project
cd my-new-project

# Remove existing git history
rm -rf .git

# Initialize new git repository
git init
git add .
git commit -m "Initial commit from template"

# Install dependencies
npm install

# Start development
npm run dev
```

#### Option 3: Manual Copy

Simply copy the entire folder structure to a new location and follow Option 2's git initialization steps.

---

### Fresh Installation (Not Using Template)

### Prerequisites

- **Node.js v20.x** (Strictly enforced by `preinstall` script)
- **npm** (or preferred package manager)

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR_REPO_URL] nextjs-pro-template
    cd nextjs-pro-template
    ```
2.  **Install Dependencies:** The `preinstall` script will check your Node version.
    ```bash
    npm install
    ```
3.  **Start Development Server:**
    ```bash
    npm run dev
    ```

### Recommended VS Code Setup

Upon opening the project, VS Code will recommend extensions found in the **`.vscode/extensions.json`** file. It is strongly recommended to **install all** of them to ensure correct linting, formatting, and Tailwind IntelliSense.

---

## 📁 Project Structure

All application code resides inside the **`src/`** directory for a clean separation from configuration files.

```
├── .husky/             # Git hook scripts enforced by Husky
├── .vscode/            # Recommended IDE settings and extensions
├── node_modules/
├── public/             # Static assets (images, fonts)
├── src/                # 💡 All application source code
│   ├── app/            # Next.js App Router (Routing, Layouts, Pages)
│   ├── components/     # Reusable React components (UI and Domain-specific)
│   ├── lib/            # Utility functions, helpers, constants
│   ├── hooks/          # Custom React hooks
│   └── store/          # Zustand store definitions (where state management lives)
├── jest.config.mjs     # Jest configuration for unit tests
├── playwright.config.ts# Playwright configuration for E2E tests
├── next.config.ts      # Next.js configuration
├── Dockerfile          # Production Docker image (multi-stage)
├── Dockerfile.dev      # Development Docker image
├── docker-compose.yml  # Docker orchestration
├── package.json
├── tsconfig.json       # TypeScript configuration (using '@/ for src/ alias)
└── README.md
```

---

## 🐳 Docker Support

This template includes production-ready Docker configuration:

```bash
# Development with hot reload
docker-compose up app-dev

# Production build
docker-compose --profile production up app

# Or use Docker directly
docker build -t nextjs-app .
docker run -p 3000:3000 nextjs-app
```

**Features:**

- ✅ Multi-stage build (~150MB optimized image)
- ✅ Non-root user for security
- ✅ Hot reload in development
- ✅ Optional PostgreSQL & Redis services
- ✅ Production-ready configuration

📖 **See [DOCKER.md](./DOCKER.md) for complete documentation**

---

## ⚙️ Development Workflow & Scripts

This template uses a highly automated workflow to maintain code quality.

### Code Quality Enforcement

The combination of **Husky** and **lint-staged** ensures that only properly formatted and linted code makes it into the repository.

1.  **Stage Files:** `git add .`
2.  **Commit:** `git commit -m "feat: my new feature"`
    - **Husky** intercepts the commit.
    - **lint-staged** runs ESLint and Prettier ONLY on the files you staged.
    - If any errors (linting or formatting) are found, the commit is **aborted**, forcing you to fix them.

### Available Scripts

| Script              | Description                                                          |
| :------------------ | :------------------------------------------------------------------- |
| `npm run dev`       | Starts the development server using **Turbopack** for maximum speed. |
| `npm run build`     | Creates a production build in the `.next` folder.                    |
| `npm run start`     | Runs the production build locally.                                   |
| `npm run lint`      | Runs **ESLint** manually across the entire codebase.                 |
| `npm run test:unit` | Runs all component and unit tests using **Jest**.                    |
| `npm run test:e2e`  | Runs all End-to-End tests using **Playwright**.                      |

---

## 🧪 Testing

### Unit & Component Testing (Jest/RTL)

- **Tools:** Jest is the test runner, and React Testing Library (RTL) is the utility used to interact with components via the DOM.
- **Goal:** Ensure individual components and functions behave as expected from a user's point of view.
- **Location:** Test files should live next to the component they test, named `[ComponentName].test.tsx`.

### End-to-End Testing (Playwright)

- **Tool:** Playwright is configured to simulate full user journeys in real browsers (Chromium, Firefox, WebKit).
- **Goal:** Verify complex, multi-page user flows and server-side interactions.
- **Location:** E2E tests are stored in the `tests/` directory at the project root.

---

## 🎨 State Management Philosophy (Zustand & Context)

This template enforces a **hybrid state management strategy** to maximize performance, scalability, and code clarity. The choice of tool depends entirely on the **frequency of data change** and the **scope of access** required.

### 1\. 🐻 Primary Tool: Zustand

**Zustand** is used for all **global, frequently changing, or highly complex application state**. This includes user session data, global filters, client-side caching of API data, and feature flags.

#### Why Zustand?

- **Selective Rendering:** Zustand uses **selectors**, allowing components to subscribe only to the specific piece of state they use. If another, unrelated piece of state in the same store updates, the consuming component **does not re-render**. This solves the primary performance issue associated with native React Context.
- **Minimal Boilerplate:** Stores are simple functions and do not require a Provider component, keeping the root layout clean.
- **Decoupled Logic:** State logic is defined outside of the React component tree, making it easy to test and reuse in non-React environments.

#### Usage Example:

Accessing only the user's name will prevent a re-render if only `isLoggedIn` changes:

```typescript
// Accessing state using a selector
const { username } = useAuthStore((state) => ({
  username: state.user?.username,
}))
```

### 2\. ⚛️ Secondary Tool: React Context

**React Context** is reserved for **infrequently changing, non-critical data** that relies on dependency injection or passing configuration down a component tree.

#### Why React Context?

- **Native & Stable:** It's a built-in React feature, requiring zero external dependencies.
- **Ambient Data:** It's perfect for data that is _ambient_ to the application, such as the current theme, language locale, or a configuration object.

#### The Performance Caveat

**Context should be avoided for frequent updates.** When the value passed to a Context Provider changes, **all consumers within its subtree re-render**, even if they didn't use the changed property.

To mitigate this, the template uses **`useMemo`** and **`useCallback`** in the Provider definition (`src/store/themeContext.tsx`) to ensure the context value is only updated when absolutely necessary.

| Scenario                         | Recommended Tool  | Example Use Case                                                                        |
| :------------------------------- | :---------------- | :-------------------------------------------------------------------------------------- |
| **High Frequency / Large Data**  | **Zustand**       | User profile details, shopping cart items, form data, application-wide filter settings. |
| **Low Frequency / Ambient Data** | **React Context** | Light/Dark Theme setting, language selection, API URL base path configuration.          |

---

## 🌓 Dark Mode Implementation (Tailwind v4)

This template implements a fully functional dark mode using **Tailwind CSS v4** class-based approach. The implementation is optimized to prevent hydration mismatches and provides a seamless user experience.

### How It Works

1. **Theme Provider** (`src/store/themeContext.tsx`):
   - Manages theme state using React Context
   - Applies the `dark` class to the `<html>` element when dark mode is active
   - Memoizes values to prevent unnecessary re-renders

2. **Tailwind v4 Configuration** (`src/app/globals.css`):

   ```css
   @import 'tailwindcss';
   @variant dark (&:where(.dark, .dark *));
   ```

   The `@variant dark` directive tells Tailwind v4 to apply dark mode styles when the `.dark` class is present on an element or its ancestors.

3. **Layout Configuration** (`src/app/layout.tsx`):
   - The `<html>` tag includes `suppressHydrationWarning` attribute
   - This prevents React from warning about class mismatches during hydration
   - Required because the dark class is applied client-side after initial server render

### Using Dark Mode in Components

Simply use the `dark:` prefix on any Tailwind utility class:

```tsx
<div className="bg-white text-gray-900 dark:bg-gray-800 dark:text-white">
  This text adapts to light/dark mode
</div>
```

### Toggle Implementation

The template includes a pre-built toggle button in `AuthThemeControls.tsx`:

```tsx
const { theme, toggleTheme } = useTheme()

<button onClick={toggleTheme}>
  Toggle Theme: {theme === 'light' ? '🌞 Light' : '🌙 Dark'}
</button>
```

---

## 🌐 API Integration Example

This template includes a complete example of API integration with Zustand state management, demonstrating production-ready patterns for data fetching, error handling, and optimistic updates.

### Architecture

The example uses the **JSONPlaceholder** API (a free fake REST API) to demonstrate a "Posts" feature with three layers:

#### 1. API Service Layer (`src/lib/api.ts`)

Centralized API client with:

- Type-safe request/response handling
- Generic `fetchApi()` wrapper with error handling
- CRUD operations: `getPosts()`, `createPost()`, `deletePost()`, etc.

```typescript
export async function getPosts(): Promise<Post[]> {
  return fetchApi<Post[]>('/posts')
}
```

#### 2. State Management Layer (`src/store/postsStore.ts`)

Zustand store managing:

- **Data state**: `posts[]`, `selectedPost`
- **UI state**: `isLoading`, `error`
- **Async actions**: `fetchPosts()`, `addPost()`, `removePost()`
- **Optimistic updates**: UI updates immediately, rolls back on error

```typescript
export const usePostsStore = create<PostsState>((set, get) => ({
  posts: [],
  isLoading: false,
  error: null,

  fetchPosts: async () => {
    set({ isLoading: true })
    const posts = await getPosts()
    set({ posts, isLoading: false })
  },
  // ... other actions
}))
```

#### 3. UI Component Layer (`src/components/dashboard/PostsList.tsx`)

React component that:

- Consumes the store using **selective subscriptions** (no unnecessary re-renders)
- Handles loading states and error messages
- Implements forms for creating posts
- Displays posts with delete functionality

### Key Patterns Demonstrated

| Pattern                     | Implementation                        | Benefit                           |
| :-------------------------- | :------------------------------------ | :-------------------------------- |
| **Separation of Concerns**  | API logic → Store → Component         | Easy to test, maintain, and reuse |
| **Optimistic Updates**      | UI updates before API confirmation    | Instant feedback, better UX       |
| **Error Rollback**          | Reverts optimistic changes on failure | Data consistency                  |
| **Loading States**          | `isLoading` flag in store             | Proper loading indicators         |
| **Selective Subscriptions** | Only subscribe to needed state slices | Performance optimization          |
| **Type Safety**             | TypeScript interfaces for all data    | Catch errors at compile time      |

### Try It Out

The `PostsList` component is displayed on the homepage. You can:

1. **Fetch posts** - Loads on component mount
2. **Add a post** - Uses optimistic updates (instant UI feedback)
3. **Delete a post** - Also uses optimistic updates
4. **See error handling** - Try disconnecting from the internet

This example serves as a template for building your own API integrations with proper state management patterns.

---

## 📋 Workflow: Building Your Own API Feature

Follow this step-by-step workflow when implementing a new API-driven feature. This ensures consistency, maintainability, and follows best practices demonstrated in the Posts example.

### Step 1: Define Your Data Types

**File:** `src/lib/api.ts` (or create a new file like `src/lib/types.ts`)

Define TypeScript interfaces for your data:

```typescript
// Example: User feature
export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user'
}

export interface ApiError {
  message: string
  status?: number
}
```

**✅ Best Practice:** Keep interfaces close to where they're used, or centralize in a `types.ts` file if shared across features.

---

### Step 2: Create API Service Functions

**File:** `src/lib/api.ts` (or create feature-specific files like `src/lib/userApi.ts`)

Implement API calls using the `fetchApi` wrapper pattern:

```typescript
const API_BASE_URL = 'https://your-api.com/api'

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw {
        message: `API Error: ${response.statusText}`,
        status: response.status,
      } as ApiError
    }

    return response.json()
  } catch (error) {
    if (error instanceof Error) {
      throw { message: error.message, status: 0 } as ApiError
    }
    throw error
  }
}

// Create specific API functions
export async function getUsers(): Promise<User[]> {
  return fetchApi<User[]>('/users')
}

export async function createUser(user: Omit<User, 'id'>): Promise<User> {
  return fetchApi<User>('/users', {
    method: 'POST',
    body: JSON.stringify(user),
  })
}
```

**✅ Best Practice:** Keep API functions pure - they should only handle HTTP requests, not UI state.

---

### Step 3: Create a Zustand Store

**File:** `src/store/[featureName]Store.ts` (e.g., `src/store/usersStore.ts`)

Build your state management layer with actions:

```typescript
import { create } from 'zustand'
import { User, ApiError, getUsers, createUser } from '@/lib/api'

interface UsersState {
  // Data
  users: User[]
  selectedUser: User | null

  // UI State
  isLoading: boolean
  error: ApiError | null

  // Actions
  fetchUsers: () => Promise<void>
  addUser: (user: Omit<User, 'id'>) => Promise<void>
  selectUser: (user: User | null) => void
  clearError: () => void
}

export const useUsersStore = create<UsersState>((set, get) => ({
  // Initial state
  users: [],
  selectedUser: null,
  isLoading: false,
  error: null,

  // Fetch action
  fetchUsers: async () => {
    set({ isLoading: true, error: null })
    try {
      const users = await getUsers()
      set({ users, isLoading: false })
    } catch (error) {
      set({ error: error as ApiError, isLoading: false })
    }
  },

  // Add action with optimistic update
  addUser: async (newUser) => {
    const optimisticUser: User = { ...newUser, id: Date.now() }

    // Optimistic update
    set((state) => ({ users: [optimisticUser, ...state.users] }))

    try {
      const createdUser = await createUser(newUser)
      // Replace optimistic with real data
      set((state) => ({
        users: state.users.map((u) => (u.id === optimisticUser.id ? createdUser : u)),
      }))
    } catch (error) {
      // Rollback on error
      set((state) => ({
        users: state.users.filter((u) => u.id !== optimisticUser.id),
        error: error as ApiError,
      }))
    }
  },

  selectUser: (user) => set({ selectedUser: user }),
  clearError: () => set({ error: null }),
}))
```

**✅ Best Practices:**

- Always include `isLoading` and `error` states
- Use optimistic updates for better UX (optional)
- Implement rollback logic if using optimistic updates
- Keep store actions async-capable

---

### Step 4: Build the UI Component

**File:** `src/components/[feature]/[ComponentName].tsx` (e.g., `src/components/users/UsersList.tsx`)

Create a client component that consumes the store:

```typescript
'use client'

import { useEffect } from 'react'
import { useUsersStore } from '@/store/usersStore'

export function UsersList() {
  // ✅ Selective subscription - only re-renders when these values change
  const { users, isLoading, error, fetchUsers, clearError } = useUsersStore()

  useEffect(() => {
    fetchUsers() // Fetch on mount
  }, [fetchUsers])

  return (
    <div className="rounded-lg border bg-white p-6 dark:bg-gray-800">
      <h3 className="text-xl font-semibold">Users</h3>

      {/* Error handling */}
      {error && (
        <div className="mt-2 rounded bg-red-100 p-3 text-sm text-red-700">
          Error: {error.message}
          <button onClick={clearError} className="ml-2 underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Loading state */}
      {isLoading && <p className="mt-4 text-gray-500">Loading...</p>}

      {/* Data display */}
      {!isLoading && users.length === 0 && <p className="mt-4">No users found.</p>}

      <ul className="mt-4 space-y-2">
        {users.map((user) => (
          <li key={user.id} className="rounded border p-2">
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  )
}
```

**✅ Best Practices:**

- Always add `'use client'` directive for interactive components
- Handle all three states: loading, error, success
- Use selective subscriptions (destructure only what you need)
- Display meaningful error messages to users

---

### Step 5: Add Component to a Page

**File:** `src/app/page.tsx` (or any page/layout)

Import and use your component:

```typescript
import { UsersList } from '@/components/users/UsersList'

export default function HomePage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <UsersList />
    </main>
  )
}
```

---

### Step 6: Test Your Implementation

**Verify these scenarios:**

1. ✅ **Happy Path:** Data loads and displays correctly
2. ✅ **Loading State:** Spinner/indicator shows while fetching
3. ✅ **Error Handling:** Error message displays if API fails
4. ✅ **Create/Update:** Optimistic updates work correctly
5. ✅ **Rollback:** UI reverts on failed optimistic updates
6. ✅ **Dark Mode:** Component works in both themes
7. ✅ **TypeScript:** No type errors in IDE

---

### Quick Reference: File Checklist

When adding a new API feature, you'll typically create/modify:

```
✅ src/lib/api.ts              - API functions & types
✅ src/store/[feature]Store.ts - Zustand store with actions
✅ src/components/[feature]/   - UI components
✅ src/app/page.tsx            - Import and use component
```

### Common Patterns

| Scenario                      | Pattern                                                                  |
| :---------------------------- | :----------------------------------------------------------------------- |
| **Read-only data**            | Simple `fetchData()` action with loading state                           |
| **CRUD operations**           | Implement `fetch`, `add`, `update`, `delete` actions                     |
| **Real-time updates**         | Use WebSocket in API layer, update store on messages                     |
| **Pagination**                | Add `page` and `totalPages` to store state                               |
| **Search/Filter**             | Add `searchQuery` to state, refetch on change                            |
| **Cached data**               | Check if data exists before fetching: `if (!users.length) fetchUsers()`  |
| **Authentication required**   | Add auth token to `fetchApi` headers                                     |
| **Multiple simultaneous ops** | Track loading states per operation: `isLoadingCreate`, `isLoadingDelete` |

This workflow ensures consistent, maintainable, and scalable API integrations across your application.
