// User types
export interface User {
  id: string;
  email: string;
  displayName?: string;
  firebaseUid: string;
}

// Expense types
export interface Expense {
  id: number;
  amount: number;
  description: string;
  category: Category;
  expenseDate: string; // ISO date string
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpenseRequest {
  amount: number;
  description: string;
  categoryId: number;
  expenseDate: string;
}

export interface UpdateExpenseRequest extends CreateExpenseRequest {
  id: number;
}

// Category types
export interface Category {
  id: number;
  name: string;
  color: string;
  icon?: string;
}

// Analytics types
export interface AnalyticsSummary {
  totalSpending: number;
  averageDaily: number;
  averageWeekly: number;
  averageMonthly: number;
  expenseCount: number;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export interface CategoryBreakdown {
  categoryId: number;
  categoryName: string;
  categoryColor: string;
  totalAmount: number;
  percentage: number;
  expenseCount: number;
}

export interface SpendingTrend {
  date: string;
  amount: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Expenses: undefined;
  Analytics: undefined;
  Profile: undefined;
};

export type ExpenseStackParamList = {
  ExpenseList: undefined;
  AddExpense: undefined;
  EditExpense: { expenseId: number };
  ExpenseDetails: { expenseId: number };
};

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
  displayName: string;
}

export interface ExpenseForm {
  amount: string;
  description: string;
  categoryId: number | null;
  expenseDate: Date;
}