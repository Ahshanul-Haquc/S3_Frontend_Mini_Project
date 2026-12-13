import type { Category } from './types';

export const CATEGORIES: readonly Category[] = ['regular', 'VIP'];

// Display-only. The backend is the source of truth for the real amount.
export const CATEGORY_FEE: Record<Category, number> = {
  regular: 500,
  VIP: 800,
};
