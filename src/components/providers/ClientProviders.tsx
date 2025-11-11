'use client'

import React from 'react'
import { ThemeProvider } from '@/store/themeContext'

// We will add other providers here later (e.g., query client, redux, etc.)
export function ClientProviders({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>
}
