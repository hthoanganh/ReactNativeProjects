import type { Expense } from '../types';

export interface Group {
  label: string;
  total: number;
  count: number;
}

// Gom theo danh mục, nhiều tiền nhất lên đầu
export function byCategory(expenses: Expense[]): Group[] {
  const map = new Map<string, Group>();
  for (const e of expenses) {
    const g = map.get(e.category) ?? { label: e.category, total: 0, count: 0 };
    g.total += e.amount;
    g.count += 1;
    map.set(e.category, g);
  }
  return [...map.values()].sort((a, b) => b.total - a.total);
}

// Gom theo tháng ("dd/mm/yyyy" -> "mm/yyyy"), xếp theo thời gian, lấy `limit` tháng gần nhất
export function byMonth(expenses: Expense[], limit = 6): Group[] {
  const map = new Map<string, Group>();
  for (const e of expenses) {
    const m = /^\d{2}\/(\d{2})\/(\d{4})$/.exec(e.date);
    if (!m) continue; // bỏ qua ngày sai định dạng
    const label = `${m[1]}/${m[2]}`;
    const g = map.get(label) ?? { label, total: 0, count: 0 };
    g.total += e.amount;
    g.count += 1;
    map.set(label, g);
  }
  // "mm/yyyy" -> "yyyy-mm" để so sánh theo thứ tự thời gian
  const key = (label: string) => `${label.slice(3)}-${label.slice(0, 2)}`;
  return [...map.values()].sort((a, b) => key(a.label).localeCompare(key(b.label))).slice(-limit);
}