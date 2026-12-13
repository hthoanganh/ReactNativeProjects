import { Platform, Share } from 'react-native';
import type { Expense } from '../types';

// Trả về câu để hiện toast (hoặc null nếu không cần)
export async function shareExpense(expense: Expense): Promise<string | null> {
  const message = `${expense.title}\n${expense.amount.toLocaleString('vi-VN')} đ · ${expense.category}\nNơi chi: ${expense.place}`;

  try {
    if (Platform.OS === 'web') {
      const nav: any = typeof navigator !== 'undefined' ? navigator : null;
      if (nav?.share) {
        await nav.share({ title: expense.title, text: message });
        return null;
      }
      if (nav?.clipboard) {
        await nav.clipboard.writeText(message);
        return 'Đã sao chép nội dung khoản chi';
      }
      return 'Trình duyệt không hỗ trợ chia sẻ';
    }
    await Share.share({ message });
    return null;
  } catch (e) {
    return null; // người dùng đóng bảng chia sẻ
  }
}