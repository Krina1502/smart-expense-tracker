import { apiService } from './api';
import { Category } from '@/types';
import { DEFAULT_CATEGORIES } from '@/utils/constants';

class CategoryService {
  // Get all categories
  async getCategories(): Promise<Category[]> {
    try {
      const response = await apiService.get<Category[]>('/categories');

      if (!response.success || !response.data) {
        // Fallback to default categories if API fails
        return DEFAULT_CATEGORIES.map(cat => ({ ...cat }));
      }

      return response.data;
    } catch (error) {
      // Return default categories as fallback
      return DEFAULT_CATEGORIES.map(cat => ({ ...cat }));
    }
  }

  // Get category by ID
  async getCategory(id: number): Promise<Category | null> {
    try {
      const response = await apiService.get<Category>(`/categories/${id}`);

      if (!response.success || !response.data) {
        // Fallback to default category
        const defaultCategory = DEFAULT_CATEGORIES.find(cat => cat.id === id);
        return defaultCategory ? { ...defaultCategory } : null;
      }

      return response.data;
    } catch (error) {
      // Fallback to default category
      const defaultCategory = DEFAULT_CATEGORIES.find(cat => cat.id === id);
      return defaultCategory ? { ...defaultCategory } : null;
    }
  }

  // Create custom category (future enhancement)
  async createCategory(categoryData: Omit<Category, 'id'>): Promise<Category> {
    const response = await apiService.post<Category>('/categories', categoryData);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to create category');
    }

    return response.data;
  }

  // Update category (future enhancement)
  async updateCategory(id: number, categoryData: Partial<Omit<Category, 'id'>>): Promise<Category> {
    const response = await apiService.put<Category>(`/categories/${id}`, categoryData);

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to update category');
    }

    return response.data;
  }

  // Delete category (future enhancement)
  async deleteCategory(id: number): Promise<void> {
    const response = await apiService.delete<void>(`/categories/${id}`);

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to delete category');
    }
  }

  // Get default categories (offline fallback)
  getDefaultCategories(): Category[] {
    return DEFAULT_CATEGORIES.map(cat => ({ ...cat }));
  }

  // Find category by name
  async findCategoryByName(name: string): Promise<Category | null> {
    const categories = await this.getCategories();
    return categories.find(cat => 
      cat.name.toLowerCase() === name.toLowerCase()
    ) || null;
  }
}

export const categoryService = new CategoryService();