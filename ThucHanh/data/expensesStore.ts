import { useSyncExternalStore } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EXPENSES as SAMPLE } from './expenses';
import type { Expense } from '../types';

export type ExpenseInput = Omit<Expense, 'id'>;

const KEY = 'chitieugon:expenses';

// Kho khoản chi dùng chung cho cả app. Lần đầu mở app lấy dữ liệu mẫu từ data/expenses.ts,
// sau đó mọi thay đổi được lưu vào máy và đọc lại ở lần mở sau.
let state: Expense[] = SAMPLE;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function setState(next: Expense[]) {
  state = next;
  emit();
  if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
}

// Đọc dữ liệu đã lưu một lần khi app khởi động
(async () => {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw != null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) state = parsed;
    }
  } catch (e) {
    // Đọc lỗi: dùng dữ liệu mẫu
  }
  loaded = true;
  emit();
})();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

// Dùng ngoài component (ví dụ services/api.ts)
export const getExpenses = () => state;

// Dùng trong component: danh sách khoản chi hiện tại, tự cập nhật khi có thay đổi
export function useExpenses() {
  return useSyncExternalStore(subscribe, getExpenses, getExpenses);
}

// true khi đã đọc xong dữ liệu đã lưu
export function useExpensesLoaded() {
  return useSyncExternalStore(subscribe, () => loaded, () => loaded);
}

export function addExpense(data: ExpenseInput): Expense {
  const expense: Expense = { ...data, id: String(Date.now()) };
  setState([expense, ...state]);
  return expense;
}

export function updateExpense(id: string, data: ExpenseInput) {
  setState(state.map((e) => (e.id === id ? { ...data, id } : e)));
}

export function removeExpense(id: string) {
  setState(state.filter((e) => e.id !== id));
}

// Đưa dữ liệu về bộ mẫu trong data/expenses.ts
export function resetExpenses() {
  setState(SAMPLE);
}