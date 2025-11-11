'use client'

import { useAuthStore } from '@/store/authStore'

export function UserStatusDisplay() {
  // 💡 Only selecting the pieces of state we need (Zustand selective rendering)
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
  const user = useAuthStore((state) => state.user)

  return (
    <div
      className={`w-full max-w-sm rounded-lg p-6 shadow-inner ${isLoggedIn ? 'border-indigo-500 bg-indigo-100 dark:bg-indigo-900' : 'border-yellow-500 bg-yellow-100 dark:bg-yellow-900'}`}
    >
      <h3 className="mb-2 text-xl font-bold text-indigo-800 dark:text-indigo-200">
        Session Status
      </h3>
      <p className="text-lg font-medium text-gray-700 dark:text-gray-200">
        Status:{' '}
        <span
          className={`font-extrabold ${isLoggedIn ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
        >
          {isLoggedIn ? 'AUTHENTICATED' : 'GUEST'}
        </span>
      </p>
      {user && (
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Username: {user.username} (ID: {user.id})
        </p>
      )}
    </div>
  )
}
