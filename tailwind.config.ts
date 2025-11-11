import type { Config } from 'tailwindcss'

const config: Config = {
  // 💡 Crucial setting: Allows the ThemeProvider to toggle dark mode
  // by adding/removing the 'dark' class on the <html> element.
  darkMode: 'class',

  // These paths tell Tailwind where to scan for classes to include in the final CSS bundle
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}', // Catches all files inside the src directory
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Define custom colors, fonts, spacing, etc., here.
      // Example:
      // colors: {
      //   'primary-brand': '#0070f3',
      // },
    },
  },
  plugins: [],
}
export default config
