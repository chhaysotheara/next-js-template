import { create } from 'zustand'

// 1. Define the state shape (TypeScript)
interface AuthState {
  isLoggedIn: boolean
  user: { id: number; username: string } | null
  login: (username: string) => void
  logout: () => void
}

// 2. Create the Zustand store
export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  user: null,

  // Action to handle login
  login: (username) => {
    // In a real app, you would fetch and validate the user here
    set({
      isLoggedIn: true,
      user: { id: 1, username: username },
    })
  },

  // Action to handle logout
  logout: () => {
    set({
      isLoggedIn: false,
      user: null,
    })
  },
}))
