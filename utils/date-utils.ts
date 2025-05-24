/**
 * Formats a date string to a human-readable format
 * @param dateString - The date string to format
 * @param options - Formatting options
 * @returns Formatted date string
 */
export function formatDate(
  dateString: string,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  },
): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("en-US", options).format(date)
}

/**
 * Formats a time string to a human-readable format
 * @param dateString - The date string to format
 * @returns Formatted time string
 */
export function formatTime(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  }).format(date)
}

/**
 * Formats a date and time string to a human-readable format
 * @param dateString - The date string to format
 * @returns Formatted date and time string
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  }).format(date)
}

/**
 * Returns a relative time string (e.g., "2 hours ago", "in 3 days")
 * @param dateString - The date string to format
 * @returns Relative time string
 */
export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) {
    return "just now"
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? "s" : ""} ago`
  }

  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`
  }

  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 30) {
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`
  }

  const diffInMonths = Math.floor(diffInDays / 30)
  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""} ago`
  }

  const diffInYears = Math.floor(diffInMonths / 12)
  return `${diffInYears} year${diffInYears > 1 ? "s" : ""} ago`
}

/**
 * Checks if a date is in the past
 * @param dateString - The date string to check
 * @returns True if the date is in the past
 */
export function isPastDate(dateString: string): boolean {
  const date = new Date(dateString)
  const now = new Date()
  return date < now
}

/**
 * Checks if a date is today
 * @param dateString - The date string to check
 * @returns True if the date is today
 */
export function isToday(dateString: string): boolean {
  const date = new Date(dateString)
  const now = new Date()
  return (
    date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
  )
}

/**
 * Gets the day of the week from a date string
 * @param dateString - The date string
 * @returns Day of the week (e.g., "Monday")
 */
export function getDayOfWeek(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date)
}

/**
 * Adds days to a date
 * @param dateString - The date string
 * @param days - Number of days to add
 * @returns New date string
 */
export function addDays(dateString: string, days: number): string {
  const date = new Date(dateString)
  date.setDate(date.getDate() + days)
  return date.toISOString()
}

/**
 * Gets the time slots for a given date
 * @param dateString - The date string
 * @param intervalMinutes - Interval between slots in minutes
 * @param startHour - Starting hour (24-hour format)
 * @param endHour - Ending hour (24-hour format)
 * @returns Array of time slots
 */
export function getTimeSlots(dateString: string, intervalMinutes = 30, startHour = 9, endHour = 17): string[] {
  const date = new Date(dateString)
  const slots: string[] = []

  date.setHours(startHour, 0, 0, 0)
  const endTime = new Date(date)
  endTime.setHours(endHour, 0, 0, 0)

  while (date < endTime) {
    slots.push(date.toISOString())
    date.setMinutes(date.getMinutes() + intervalMinutes)
  }

  return slots
}
