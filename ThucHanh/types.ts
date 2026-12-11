// Shared types used across the app
export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  note: string;
  tags: string[];
}

export interface Cafe {
  name: string;
  address: string;
  rating: number;
}