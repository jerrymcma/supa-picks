import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, formatDistanceToNow, isPast, isFuture } from 'date-fns';

/**
 * Merge Tailwind CSS classes with proper precedence
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format odds (American style)
 */
export function formatOdds(odds: number): string {
  if (odds > 0) {
    return `+${odds}`;
  }
  return odds.toString();
}

/**
 * Calculate implied probability from American odds
 */
export function oddsToImpliedProbability(odds: number): number {
  if (odds > 0) {
    return (100 / (odds + 100)) * 100;
  }
  return (Math.abs(odds) / (Math.abs(odds) + 100)) * 100;
}

/**
 * Calculate potential winnings from odds
 */
export function calculatePotentialWinnings(stake: number, odds: number): number {
  if (odds > 0) {
    return stake * (odds / 100);
  }
  return stake * (100 / Math.abs(odds));
}

/**
 * Format date and time
 */
export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'MMM dd, yyyy h:mm a');
}

/**
 * Format date only
 */
export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM dd, yyyy');
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

/**
 * Check if date is in the past
 */
export function isDatePast(date: string | Date): boolean {
  return isPast(new Date(date));
}

/**
 * Check if date is in the future
 */
export function isDateFuture(date: string | Date): boolean {
  return isFuture(new Date(date));
}

/**
 * Get confidence color classes
 */
export function getConfidenceColor(confidence: string): string {
  const colors: Record<string, string> = {
    lock: 'text-purple-600 bg-purple-50 border-purple-200',
    high: 'text-success-600 bg-success-50 border-success-200',
    medium: 'text-warning-600 bg-warning-50 border-warning-200',
    low: 'text-gray-600 bg-gray-50 border-gray-200',
  };
  return colors[confidence] || colors.medium;
}

/**
 * Get sport category emoji
 */
export function getSportEmoji(sport: string): string {
  const emojis: Record<string, string> = {
    MLB: '⚾',
    NBA: '🏀',
    NFL: '🏈',
    PGA: '⛳',
    NASCAR: '🏎️',
    FLEX: '🎯',
  };
  return emojis[sport] || '🏆';
}

/**
 * Get sport category color
 */
export function getSportColor(sport: string): string {
  const colors: Record<string, string> = {
    MLB: 'bg-red-500',
    NBA: 'bg-orange-500',
    NFL: 'bg-blue-600',
    PGA: 'bg-green-600',
    NASCAR: 'bg-yellow-500',
    FLEX: 'bg-purple-600',
  };
  return colors[sport] || 'bg-gray-500';
}

/**
 * Calculate ROI (Return on Investment)
 */
export function calculateROI(investment: number, returns: number): number {
  if (investment === 0) return 0;
  return ((returns - investment) / investment) * 100;
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Generate random ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * Validate email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Sleep/delay utility
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Get pick status badge color
 */
export function getPickStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'bg-blue-100 text-blue-800',
    won: 'bg-green-100 text-green-800',
    lost: 'bg-red-100 text-red-800',
    pushed: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-gray-100 text-gray-800',
  };
  return colors[status] || colors.pending;
}

/**
 * Format large numbers (e.g., 1000 -> 1K)
 */
export function formatCompactNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}
