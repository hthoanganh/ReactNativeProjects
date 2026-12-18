import type { Expense } from '../types';

// Sample data (made up for teaching). lat/lng around Cao Lanh so the map lesson has points nearby.
export const EXPENSES: Expense[] = [
  { id: '1', title: 'Tiền điện tháng 12', category: 'Hoá đơn', amount: 100000, date: '05/12/2026', note: 'Hoá đơn điện của phòng trọ, hạn đóng ngày 10.', tags: ['định kỳ', 'bắt buộc'], place: 'Điểm thu tiền điện', lat: 10.4602, lng: 105.6331 },
  { id: '2', title: 'Ăn trưa với nhóm', category: 'Ăn uống', amount: 120000, date: '08/12/2026', note: 'Họp nhóm làm đồ án, chia đều 4 người.', tags: ['nhóm'], place: 'Quán cơm Góc Phố', lat: 10.4651, lng: 105.6389 },
  { id: '3', title: 'Mua sách Nhà Giả Kim', category: 'Học tập', amount: 100000, date: '09/12/2026', note: 'Sách React Native cho môn lập trình di động.', tags: ['học tập'], place: 'Nhà sách', lat: 10.4558, lng: 105.6275 },
  { id: '4', title: 'Đổ xăng', category: 'Đi lại', amount: 80000, date: '10/12/2026', note: 'Đổ đầy bình xăng xe máy.', tags: ['định kỳ'], place: 'Trạm xăng', lat: 10.4620, lng: 105.6410 },
  { id: '5', title: 'Tiền internet', category: 'Hoá đơn', amount: 180000, date: '11/12/2026', note: 'Gói wifi hàng tháng.', tags: ['định kỳ', 'bắt buộc'], place: 'Cửa hàng viễn thông', lat: 10.4690, lng: 105.6352 },
  { id: '6', title: 'Cà phê làm bài', category: 'Ăn uống', amount: 45000, date: '11/12/2026', note: 'Ngồi quán học bài buổi tối.', tags: ['học tập'], place: 'Quán cà phê', lat: 10.4585, lng: 105.6362 },
  { id: '7', title: 'Tiền nước tháng 12', category: 'Hoá đơn', amount: 90000, date: '12/12/2026', note: 'Hoá đơn nước của phòng trọ.', tags: ['định kỳ', 'bắt buộc'], place: 'Điểm thu tiền nước', lat: 10.4571, lng: 105.6318 },
  { id: '8', title: 'Xem phim: Avengers Domdays', category: 'Giải trí', amount: 300000, date: '14/12/2026', note: 'Xem phim cuối tuần, mỗi người một vé.', tags: ['nhóm'], place: 'Rạp chiếu phim', lat: 10.4598, lng: 105.6366 },
  { id: '9', title: 'Khoá học tiếng Anh', category: 'Học tập', amount: 1000000, date: '15/12/2026', note: 'Học phí tháng 12 tại trung tâm ngoại ngữ.', tags: ['học tập', 'định kỳ'], place: 'Trung tâm ngoại ngữ', lat: 10.4637, lng: 105.6297 },
  { id: '10', title: 'Mua thuốc cảm', category: 'Sức khoẻ', amount: 55000, date: '17/12/2026', note: 'Thuốc cảm và vitamin tại nhà thuốc.', tags: [], place: 'Nhà thuốc', lat: 10.4612, lng: 105.6344 },
];

// Tags used by the filter chips
export const TAGS: string[] = ['định kỳ', 'bắt buộc', 'nhóm', 'học tập'];