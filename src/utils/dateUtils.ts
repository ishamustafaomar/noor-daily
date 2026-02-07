/**
 * Date utilities for daily content rotation and streak tracking
 */

/** Get today's date as YYYY-MM-DD string */
export function getTodayKey(): string {
  const now = new Date();
  return formatDateKey(now);
}

/** Format a Date to YYYY-MM-DD */
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Get a deterministic daily index from a date and array length */
export function getDailyIndex(arrayLength: number, dateKey?: string): number {
  const key = dateKey || getTodayKey();
  const parts = key.split('-').map(Number);
  // Simple hash: use day-of-year + year to get a rotating index
  const dayOfYear = getDayOfYear(new Date(parts[0], parts[1] - 1, parts[2]));
  const seed = parts[0] * 366 + dayOfYear;
  return seed % arrayLength;
}

/** Get day of year (1-366) */
function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

/** Check if two date keys are consecutive days */
export function areConsecutiveDays(dateA: string, dateB: string): boolean {
  const a = new Date(dateA);
  const b = new Date(dateB);
  const diff = Math.abs(a.getTime() - b.getTime());
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.abs(diff - oneDay) < 1000; // Allow 1 second tolerance
}

/** Get yesterday's date key */
export function getYesterdayKey(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  return formatDateKey(now);
}

/** Format a date for display */
export function formatDisplayDate(dateKey: string): string {
  const date = new Date(dateKey + 'T00:00:00');
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
}

/** Get a greeting based on time of day */
export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

/** Get Islamic greeting based on time */
export function getIslamicGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Sabah al-Khayr';
  if (hour < 17) return 'As-Salamu Alaykum';
  return 'Masa al-Khayr';
}
