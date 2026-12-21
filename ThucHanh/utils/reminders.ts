import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

const CHANNEL = 'reminders';
const LEAD_MINUTES = 30; // nhắc trước giờ hẹn bao nhiêu phút

export interface ReminderResult {
  id?: string; // có id nghĩa là đã đặt được nhắc lịch
  reason?: string; // không đặt được thì ghi lý do
}

// Khi app đang mở vẫn hiện thông báo
Notifications.setNotificationHandler({
  handleNotification: async () =>
    ({
      shouldShowAlert: true,
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }) as any,
});

// Xin quyền thông báo (Android 13+ cần xin; Android cần tạo kênh trước)
async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Nhắc lịch trả tiền',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return !!asked.granted;
}

async function scheduleAt(title: string, body: string, at: Date): Promise<string> {
  return Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: at,
      channelId: CHANNEL,
    } as any,
  });
}

// Đặt thông báo nhắc trước giờ hẹn 30 phút
export async function schedulePlanReminder(title: string, when: Date): Promise<ReminderResult> {
  try {
    const at = new Date(when.getTime() - LEAD_MINUTES * 60 * 1000);
    if (at.getTime() <= Date.now() + 5000) return { reason: 'giờ nhắc đã qua' };
    if (!(await ensurePermission())) return { reason: 'chưa cấp quyền thông báo' };
    const id = await scheduleAt(
      'Sắp đến hạn trả tiền',
      `${title} · lúc ${when.toLocaleString('vi-VN')}`,
      at
    );
    return { id };
  } catch (e) {
    return { reason: 'không đặt được nhắc lịch' };
  }
}

// Gửi một thông báo thử sau 5 giây
export async function sendTestNotification(): Promise<ReminderResult> {
  try {
    if (!(await ensurePermission())) return { reason: 'chưa cấp quyền thông báo' };
    const id = await scheduleAt(
      'Thông báo thử',
      'Nhắc lịch của Chi Tiêu Gọn đang hoạt động.',
      new Date(Date.now() + 5000)
    );
    return { id };
  } catch (e) {
    return { reason: 'không gửi được thông báo' };
  }
}

// Hủy thông báo đã đặt (khi xóa lịch)
export async function cancelReminder(id?: string) {
  if (!id) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch (e) {
    // bỏ qua
  }
}