interface ExpenseForm {
  title: string;
  amount: string;
}

export interface ExpenseErrors {
  title?: string;
  amount?: string;
}

// Trả về object các lỗi; rỗng nghĩa là hợp lệ
export function validateExpense({ title, amount }: ExpenseForm): ExpenseErrors {
  const errors: ExpenseErrors = {};

  if (!title.trim()) errors.title = 'Vui lòng nhập tên khoản chi';
  else if (title.trim().length < 2) errors.title = 'Tên quá ngắn';

  const n = Number(amount);
  if (!amount || !Number.isFinite(n) || n <= 0) errors.amount = 'Số tiền phải lớn hơn 0';
  else if (n > 1000000000) errors.amount = 'Số tiền tối đa 1.000.000.000 đ';

  return errors;
}