import { AuthThemeControls } from '@/components/dashboard/AuthThemeControls'
import { UserStatusDisplay } from '@/components/dashboard/UserStatusDisplay'
import { PostsList } from '@/components/dashboard/PostsList'

// This component is a Server Component by default

export default function HomePage() {
  // 💡 Example of fetching data in a Server Component
  const serverTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 p-8 transition-colors duration-300 dark:bg-gray-900">
      {/* Header Section */}
      <header className="mb-12 text-center">
        <h1 className="mb-2 text-5xl font-extrabold text-gray-900 dark:text-white">
          Template Dashboard Ready!
        </h1>
        <p className="text-xl font-medium text-indigo-600 dark:text-indigo-400">
          Next.js 16, Tailwind, Zustand, and React Compiler running.
        </p>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Rendered by Server at: {serverTime}
        </p>
      </header>

      {/* Main Content Grid */}
      <section className="grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        {/* Client Component 1: State Display */}
        <div className="flex justify-center">
          <UserStatusDisplay />
        </div>

        {/* Client Component 2: Interactive Controls */}
        <div className="flex justify-center">
          <AuthThemeControls />
        </div>
      </section>

      {/* API Integration Demo */}
      <section className="mt-8 flex w-full justify-center">
        <PostsList />
      </section>

      <footer className="mt-12 text-center text-sm text-gray-400 dark:text-gray-600">
        *Client components use use client and handle state changes (Zustand & Context).
      </footer>
    </main>
  )
}
