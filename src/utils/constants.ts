// API Configuration
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://your-production-api.com/api';

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@smart_expense_tracker:auth_token',
  USER_DATA: '@smart_expense_tracker:user_data',
  OFFLINE_EXPENSES: '@smart_expense_tracker:offline_expenses',
} as const;

// Default Categories
export const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Food', color: '#FF6B6B', icon: 'food' },
  { id: 2, name: 'Transportation', color: '#4ECDC4', icon: 'car' },
  { id: 3, name: 'Entertainment', color: '#45B7D1', icon: 'movie' },
  { id: 4, name: 'Shopping', color: '#96CEB4', icon: 'shopping-bag' },
  { id: 5, name: 'Bills', color: '#FFEAA7', icon: 'receipt' },
  { id: 6, name: 'Healthcare', color: '#DDA0DD', icon: 'medical-bag' },
  { id: 7, name: 'Other', color: '#95A5A6', icon: 'dots-horizontal' },
] as const;

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM DD, YYYY',
  API: 'YYYY-MM-DD',
  FULL: 'MMMM DD, YYYY',
} as const;

// Validation Rules
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  AMOUNT_MAX_DIGITS: 10,
  DESCRIPTION_MAX_LENGTH: 255,
} as const;

// Chart Colors
export const CHART_COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
  '#FFEAA7', '#DDA0DD', '#95A5A6', '#F39C12',
  '#E74C3C', '#9B59B6', '#3498DB', '#1ABC9C'
] as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  EMAIL_REQUIRED: 'Email is required.',
  PASSWORD_REQUIRED: 'Password is required.',
  AMOUNT_REQUIRED: 'Amount is required.',
  CATEGORY_REQUIRED: 'Category is required.',
  INVALID_AMOUNT: 'Please enter a valid amount.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
} as const;