import type { Expense } from '../types';

// Sample data (made up for teaching)
export const EXPENSES: Expense[] = [
  { id: '1', title: 'Tiền điện tháng 12', category: 'Hoá đơn', amount: 450000, date: '05/12/2026', note: 'Hoá đơn điện của phòng trọ, hạn đóng ngày 10.', tags: ['định kỳ', 'bắt buộc'] },
  { id: '2', title: 'Ăn trưa với nhóm', category: 'Ăn uống', amount: 120000, date: '08/12/2026', note: 'Họp nhóm làm đồ án, chia đều 4 người.', tags: ['nhóm'] },
  { id: '3', title: 'Mua sách lập trình', category: 'Học tập', amount: 250000, date: '09/12/2026', note: 'Sách React Native cho môn lập trình di động.', tags: ['học tập'] },
  { id: '4', title: 'Đổ xăng', category: 'Đi lại', amount: 80000, date: '10/12/2026', note: 'Đổ đầy bình xăng xe máy.', tags: ['định kỳ'] },
  { id: '5', title: 'Tiền internet', category: 'Hoá đơn', amount: 200000, date: '11/12/2026', note: 'Gói wifi hàng tháng.', tags: ['định kỳ', 'bắt buộc'] },
  { id: '6', title: 'Cà phê làm bài', category: 'Ăn uống', amount: 45000, date: '11/12/2026', note: 'Ngồi quán học bài buổi tối.', tags: ['học tập'] },
];

// Tags used by the filter chips in a later lesson
export const TAGS: string[] = ['định kỳ', 'bắt buộc', 'nhóm', 'học tập'];