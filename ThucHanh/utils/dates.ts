const pad = (n: number) => String(n).padStart(2, '0');

// Date -> "dd/mm/yyyy"
export const formatDate = (d: Date) =>
  `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;

// "dd/mm/yyyy" -> Date (lấy giữa trưa để tránh lệch múi giờ); sai định dạng thì lấy hôm nay
export function parseDate(s: string): Date {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
  if (!m) return new Date();
  return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 12, 0, 0);
}