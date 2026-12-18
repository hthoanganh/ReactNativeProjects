// Design tokens shared by every screen
export const colors = {
  bg: '#ffffff',
  card: '#f5f5f7',
  line: '#e5e5ea',
  ink: '#1d1d1f',
  mute: '#6e6e73',
  brand: '#0a84ff',
  ok: '#34c759',
  amount: '#b45309',
};

export const space = { sm: 8, md: 16, lg: 24 };

export const radius = { card: 12, box: 8 };

// Khoảng đệm cho nội dung: top = xích xuống, bottom = chừa chỗ dưới thanh tab kính
export const layout = { top: 48, bottom: 150 };

// Mỗi danh mục một màu avatar
export const categoryColors: Record<string, string> = {
  'Hoá đơn': '#ff9f0a',
  'Ăn uống': '#ff375f',
  'Học tập': '#5e5ce6',
  'Đi lại': '#30b0c7',
  'Giải trí': '#bf5af2',
  'Sức khoẻ': '#30d158',
};
export const categoryColor = (category: string) => categoryColors[category] ?? colors.brand;

// Bóng đổ nhẹ cho thẻ
export const shadow = {
  shadowColor: '#000',
  shadowOpacity: 0.06,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};