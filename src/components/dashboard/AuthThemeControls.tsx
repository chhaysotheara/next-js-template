'use client'

import { useAuthStore } from '@/store/authStore'
import { useTheme } from '@/store/themeContext'

export function AuthThemeControls() {
  const { isLoggedIn, login, logout, user } = useAuthStore()
  const { theme, toggleTheme } = useTheme()

  const handleAuth = () => {
    if (isLoggedIn) {
      logout()
    } else {
      login('TemplateUser')
    }
  }

  return (
    <div className="flex w-full max-w-sm flex-col space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Controls</h3>

      {/* 1. Zustand Auth Control */}
      <button
        onClick={handleAuth}
        className={`w-full rounded px-4 py-2 font-medium transition duration-150 ${
          isLoggedIn
            ? 'bg-red-500 text-white hover:bg-red-600'
            : 'bg-green-500 text-white hover:bg-green-600'
        }`}
      >
        {isLoggedIn ? 'Log Out' : 'Log In as User'}
      </button>

      {/* 2. Context Theme Control */}
      <button
        onClick={toggleTheme}
        className="w-full rounded bg-gray-200 px-4 py-2 font-medium text-gray-900 transition duration-150 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
      >
        Toggle Theme: {theme === 'light' ? '🌞 Light' : '🌙 Dark'}
      </button>
    </div>
  )
}
