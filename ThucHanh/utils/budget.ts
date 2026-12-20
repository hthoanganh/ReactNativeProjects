import type { Expense } from '../types';

// "dd/mm/yyyy" -> "mm/yyyy" (sai định dạng thì trả chuỗi rỗng)
export function monthOf(date: string): string {
  const m = /^\d{2}\/(\d{2})\/(\d{4})$/.exec(date);
  return m ? `${m[1]}/${m[2]}` : '';
}

// Tháng hiện tại dạng "mm/yyyy"
export function currentMonth(): string {
  const d = new Date();
  return `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

// Tổng tiền các khoản chi trong một tháng
export function spentInMonth(expenses: Expense[], month: string): number {
  return expenses.filter((e) => monthOf(e.date) === month).reduce((sum, e) => sum + e.amount, 0);
}

export type BudgetLevel = 'ok' | 'warn' | 'over';

// ok: dưới 80% · warn: từ 80% đến hết ngân sách · over: đã vượt
export function budgetLevel(spent: number, budget: number): BudgetLevel {
  if (budget <= 0) return 'ok';
  const ratio = spent / budget;
  if (ratio > 1) return 'over';
  return ratio >= 0.8 ? 'warn' : 'ok';
}