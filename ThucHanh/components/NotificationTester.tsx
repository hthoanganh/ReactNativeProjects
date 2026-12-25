import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useToast } from '../context/ToastContext';
import { getNotificationStatus, sendTestNotification } from '../utils/reminders';
import { colors, radius, space } from '../theme';

// Ba nút để kiểm tra thông báo: gửi ngay, gửi sau 5 giây, xem tình trạng
export default function NotificationTester() {
  const toast = useToast();
  const [status, setStatus] = useState('');

  async function send(mode: 'now' | 'later') {
    const result = await sendTestNotification(mode);
    toast.show(
      result.id
        ? mode === 'now'
          ? 'Đã gửi thông báo ngay'
          : 'Sẽ có thông báo sau 5 giây'
        : `Không gửi được (${result.reason})`
    );
  }

  async function check() {
    setStatus(await getNotificationStatus());
  }

  return (
    <View style={{ gap: space.sm }}>
      <Pressable style={styles.btn} onPress={() => send('now')}>
        <Ionicons name="flash-outline" size={18} color={colors.brand} />
        <Text style={styles.text}>Gửi thông báo ngay</Text>
      </Pressable>
      <Pressable style={styles.btn} onPress={() => send('later')}>
        <Ionicons name="timer-outline" size={18} color={colors.brand} />
        <Text style={styles.text}>Gửi thông báo sau 5 giây</Text>
      </Pressable>
      <Pressable style={styles.btn} onPress={check}>
        <Ionicons name="information-circle-outline" size={18} color={colors.brand} />
        <Text style={styles.text}>Kiểm tra tình trạng</Text>
      </Pressable>
      {!!status && <Text style={styles.status}>{status}</Text>}
      <Text style={styles.hint}>Dùng để kiểm tra thông báo. Trên web chưa hỗ trợ.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: '#e8f1ff',
  },
  text: { color: colors.brand, fontWeight: '600', fontSize: 16 },
  status: { color: colors.ink, fontSize: 14 },
  hint: { color: colors.mute, fontSize: 13 },
});