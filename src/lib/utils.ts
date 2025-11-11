/**
 * Utility functions for the application
 * Add your helper functions here
 */

/**
 * Example utility function: Formats a date string
 * @param date - Date object or string to format
 * @returns Formatted date string
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Example utility function: Generates a random ID
 * @returns Random alphanumeric string
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15)
}

/**
 * Example utility function: Truncates text to a specified length
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text with ellipsis if needed
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}
