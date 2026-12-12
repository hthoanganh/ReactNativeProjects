interface PlanForm {
  payee: string;
  phone: string;
  people: string;
  when: Date;
}

export interface PlanErrors {
  payee?: string;
  phone?: string;
  people?: string;
  when?: string;
}

// Returns an object of error messages; empty object means the form is valid
export function validatePlan({ payee, phone, people, when }: PlanForm): PlanErrors {
  const errors: PlanErrors = {};

  if (!payee.trim()) errors.payee = 'Vui lòng nhập tên người nhận';
  else if (payee.trim().length < 2) errors.payee = 'Tên quá ngắn';

  if (!/^0\d{9}$/.test(phone)) errors.phone = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';

  // Thử thách: số người phải từ 1 đến 6
  const n = Number(people);
  if (!/^\d+$/.test(people) || n < 1 || n > 6) errors.people = 'Số người phải từ 1 đến 6';

  // Allow one minute of slack so "now" still passes
  if (when.getTime() < Date.now() - 60000) errors.when = 'Thời gian phải ở tương lai';

  return errors;
}