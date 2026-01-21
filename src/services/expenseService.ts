import { apiService } from './api';
import { 
  Expense, 
  CreateExpenseRequest, 
  UpdateExpenseRequest, 
  ApiResponse 
} from '@/types';

class ExpenseService {
  // Get all expenses with optional filtering and pagination
  async getExpenses(params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    startDate?: string;
    endDate?: string;
    search?: string;
  }): Promise<{ expenses: Expense[]; total: number; page: number; totalPages: number }> {
    const response = await apiService.get<{
      expenses: Expense[];
      total: number;
      page: number;
      totalPages: number;
    }>('/expenses', params);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch expenses');
    }

    return response.data;
  }

  // Get single expense by ID
  async getExpense(id: number): Promise<Expense> {
    const response = await apiService.get<Expense>(`/expenses/${id}`);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch expense');
    }

    return response.data;
  }

  // Create new expense
  async createExpense(expenseData: CreateExpenseRequest): Promise<Expense> {
    const response = await apiService.post<Expense>('/expenses', expenseData);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to create expense');
    }

    return response.data;
  }

  // Update existing expense
  async updateExpense(expenseData: UpdateExpenseRequest): Promise<Expense> {
    const { id, ...updateData } = expenseData;
    const response = await apiService.put<Expense>(`/expenses/${id}`, updateData);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to update expense');
    }

    return response.data;
  }

  // Delete expense
  async deleteExpense(id: number): Promise<void> {
    const response = await apiService.delete<void>(`/expenses/${id}`);

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to delete expense');
    }
  }

  // Get expenses by category
  async getExpensesByCategory(categoryId: number, params?: {
    startDate?: string;
    endDate?: string;
  }): Promise<Expense[]> {
    const response = await apiService.get<Expense[]>(`/expenses/category/${categoryId}`, params);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch expenses by category');
    }

    return response.data;
  }

  // Get recent expenses
  async getRecentExpenses(limit: number = 10): Promise<Expense[]> {
    const response = await apiService.get<Expense[]>('/expenses/recent', { limit });

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch recent expenses');
    }

    return response.data;
  }
}

export const expenseService = new ExpenseService();