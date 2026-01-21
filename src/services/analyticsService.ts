import { apiService } from './api';
import { 
  AnalyticsSummary, 
  CategoryBreakdown, 
  SpendingTrend 
} from '@/types';

class AnalyticsService {
  // Get spending summary for a date range
  async getSummary(params: {
    startDate: string;
    endDate: string;
  }): Promise<AnalyticsSummary> {
    const response = await apiService.get<AnalyticsSummary>('/analytics/summary', params);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch analytics summary');
    }

    return response.data;
  }

  // Get spending breakdown by category
  async getCategoryBreakdown(params: {
    startDate: string;
    endDate: string;
  }): Promise<CategoryBreakdown[]> {
    const response = await apiService.get<CategoryBreakdown[]>('/analytics/categories', params);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch category breakdown');
    }

    return response.data;
  }

  // Get spending trends over time
  async getSpendingTrends(params: {
    startDate: string;
    endDate: string;
    groupBy?: 'day' | 'week' | 'month';
  }): Promise<SpendingTrend[]> {
    const response = await apiService.get<SpendingTrend[]>('/analytics/trends', params);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch spending trends');
    }

    return response.data;
  }

  // Get current month summary
  async getCurrentMonthSummary(): Promise<AnalyticsSummary> {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];

    return this.getSummary({ startDate, endDate });
  }

  // Get current week summary
  async getCurrentWeekSummary(): Promise<AnalyticsSummary> {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const endOfWeek = new Date(now.setDate(startOfWeek.getDate() + 6));

    const startDate = startOfWeek.toISOString().split('T')[0];
    const endDate = endOfWeek.toISOString().split('T')[0];

    return this.getSummary({ startDate, endDate });
  }

  // Get year-to-date summary
  async getYearToDateSummary(): Promise<AnalyticsSummary> {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), 0, 1).toISOString().split('T')[0];
    const endDate = now.toISOString().split('T')[0];

    return this.getSummary({ startDate, endDate });
  }

  // Get top spending categories
  async getTopCategories(params: {
    startDate: string;
    endDate: string;
    limit?: number;
  }): Promise<CategoryBreakdown[]> {
    const breakdown = await this.getCategoryBreakdown(params);
    const limit = params.limit || 5;
    
    return breakdown
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, limit);
  }
}

export const analyticsService = new AnalyticsService();