import { getExpenses } from '../data/expensesStore';
import type { Expense } from '../types';

interface ExpensePage {
  items: Expense[];
  totalPages: number;
}

// Thử thách bài 6: đổi số này và xem thanh tiến độ thay đổi
export const PAGE_SIZE = 4;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Pretend the server sends the list in pages of PAGE_SIZE items
export async function fetchExpensesPage(page: number): Promise<ExpensePage> {
  await wait(700);
  // Bỏ comment dòng dưới để thử trạng thái lỗi:
  // throw new Error('Mất mạng');
  const all = getExpenses();
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: all.slice(start, start + PAGE_SIZE),
    totalPages: Math.max(1, Math.ceil(all.length / PAGE_SIZE)),
  };
}