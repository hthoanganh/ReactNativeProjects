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

const messageOf = (e: unknown) => String((e as any)?.message ?? e);

// Xin quyền thông báo (Android 13+ cần xin; Android cần tạo kênh trước)
async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync(CHANNEL, {
        name: 'Nhắc lịch trả tiền',
        importance: Notifications.AndroidImportance.HIGH,
      });
    } catch (e) {
      // Một số bản Android / Expo Go lỗi native khi tạo channel -> bỏ qua để vẫn gửi được
      console.warn('setNotificationChannelAsync skipped:', messageOf(e));
    }
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return !!asked.granted;
}

// at = null thì gửi ngay lập tức
async function schedule(title: string, body: string, at: Date | null): Promise<string> {
  return Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: false, // Android: nếu true thì sẽ phát âm thanh mặc định, nhưng không có âm thanh riêng
      data: { screen: 'profile' }, // Luôn kèm data để tránh Intent rỗng gây crash trên Android
    },
    trigger: at
      ? ({
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: at,
        } as any)
      : null,
  });
}

// Đặt thông báo nhắc trước giờ hẹn 30 phút
export async function schedulePlanReminder(title: string, when: Date): Promise<ReminderResult> {
  try {
    const at = new Date(when.getTime() - LEAD_MINUTES * 60 * 1000);
    if (at.getTime() <= Date.now() + 5000) return { reason: 'giờ nhắc đã qua' };
    if (!(await ensurePermission())) return { reason: 'chưa cấp quyền thông báo' };
    const id = await schedule(
      'Sắp đến hạn trả tiền',
      `${title} · lúc ${when.toLocaleString('vi-VN')}`,
      at
    );
    return { id };
  } catch (e) {
    console.warn('schedulePlanReminder', e);
    return { reason: 'không đặt được nhắc lịch' };
  }
}

// Gửi thông báo thử: ngay lập tức hoặc sau 5 giây
export async function sendTestNotification(mode: 'now' | 'later' = 'later'): Promise<ReminderResult> {
  try {
    if (!(await ensurePermission())) return { reason: 'chưa cấp quyền thông báo' };
    const id = await schedule(
      'Thông báo thử',
      'Nhắc lịch của Chi Tiêu đang hoạt động.',
      mode === 'now' ? null : new Date(Date.now() + 5000)
    );
    return { id };
  } catch (e) {
    console.warn('sendTestNotification', e);
    return { reason: messageOf(e) };
  }
}

// Tình trạng quyền và số thông báo đang chờ nổ
export async function getNotificationStatus(): Promise<string> {
  try {
    const perm = await Notifications.getPermissionsAsync();
    const waiting = await Notifications.getAllScheduledNotificationsAsync();
    return `Quyền thông báo: ${perm.granted ? 'đã cấp' : 'chưa cấp'} · đang chờ nổ: ${waiting.length}`;
  } catch (e) {
    return `Lỗi: ${messageOf(e)}`;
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