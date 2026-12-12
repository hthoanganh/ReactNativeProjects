import { EXPENSES } from '../data/expenses';
import type { Expense } from '../types';

interface ExpensePage {
  items: Expense[];
  totalPages: number;
}

// Thử thách: đổi số này (1, 2, 3, 6...) và xem thanh tiến độ thay đổi
export const PAGE_SIZE = 2;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Pretend the server sends the list in pages of PAGE_SIZE items
export async function fetchExpensesPage(page: number): Promise<ExpensePage> {
  await wait(700);
  // Bỏ comment dòng dưới để thử trạng thái lỗi:
  // throw new Error('Mất mạng');
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: EXPENSES.slice(start, start + PAGE_SIZE),
    totalPages: Math.ceil(EXPENSES.length / PAGE_SIZE),
  };
}