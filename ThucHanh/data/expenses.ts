import type { Expense } from '../types';

// Sample data (made up for teaching). lat/lng around Cao Lanh so the map lesson has points nearby.
export const EXPENSES: Expense[] = [
  { id: '1', title: 'Tiền điện tháng 12', category: 'Hoá đơn', amount: 450000, date: '05/12/2026', note: 'Hoá đơn điện của phòng trọ, hạn đóng ngày 10.', tags: ['định kỳ', 'bắt buộc'], place: 'Điểm thu tiền điện', lat: 10.4602, lng: 105.6331 },
  { id: '2', title: 'Ăn trưa với nhóm', category: 'Ăn uống', amount: 120000, date: '08/12/2026', note: 'Họp nhóm làm đồ án, chia đều 4 người.', tags: ['nhóm'], place: 'Quán cơm Góc Phố', lat: 10.4651, lng: 105.6389 },
  { id: '3', title: 'Mua sách lập trình', category: 'Học tập', amount: 250000, date: '09/12/2026', note: 'Sách React Native cho môn lập trình di động.', tags: ['học tập'], place: 'Nhà sách', lat: 10.4558, lng: 105.6275 },
  { id: '4', title: 'Đổ xăng', category: 'Đi lại', amount: 80000, date: '10/12/2026', note: 'Đổ đầy bình xăng xe máy.', tags: ['định kỳ'], place: 'Trạm xăng', lat: 10.4620, lng: 105.6410 },
  { id: '5', title: 'Tiền internet', category: 'Hoá đơn', amount: 200000, date: '11/12/2026', note: 'Gói wifi hàng tháng.', tags: ['định kỳ', 'bắt buộc'], place: 'Cửa hàng viễn thông', lat: 10.4690, lng: 105.6352 },
  { id: '6', title: 'Cà phê làm bài', category: 'Ăn uống', amount: 45000, date: '11/12/2026', note: 'Ngồi quán học bài buổi tối.', tags: ['học tập'], place: 'Quán cà phê', lat: 10.4585, lng: 105.6362 },
];

// Tags used by the filter chips
export const TAGS: string[] = ['định kỳ', 'bắt buộc', 'nhóm', 'học tập'];