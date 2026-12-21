// Shared types used across the app
export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  note: string;
  tags: string[];
  // Nơi chi tiêu (dùng cho bản đồ và khoảng cách)
  place: string;
  lat: number;
  lng: number;
}

// An expense plus its distance (km) from the user, once the location is known
export interface ExpenseWithDistance extends Expense {
  km?: number | null;
}

// Một lịch hẹn trả tiền tạo từ form "Đặt lịch trả"
export interface PaymentPlan {
  id: string;
  expense: Expense;
  payee: string;
  phone: string;
  people: number;
  // ISO date string
  when: string;
  note: string;
  remind: boolean;
    notificationId?: string; // id thông báo đã đặt, dùng để hủy nhắc lịch
}