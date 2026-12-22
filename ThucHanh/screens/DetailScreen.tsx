import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import AmountChart from '../components/AmountChart';
import ConfirmModal from '../components/ConfirmModal';
import { removeExpense, useExpenses } from '../data/expensesStore';
import { usePaid } from '../context/PaidContext';
import { useToast } from '../context/ToastContext';
import { usePlans } from '../context/PlansContext';
import { cancelReminder } from '../utils/reminders';
import { categoryColor, colors, radius, space } from '../theme';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const expenses = useExpenses();
  const { isPaid, toggle } = usePaid();
  const toast = useToast();
  const { plans, remove: removePlan } = usePlans();
  const expense = expenses.find((item) => item.id === id);
  const paid = expense ? isPaid(expense.id) : false;
  const [imageFailed, setImageFailed] = useState(false);
  const [confirming, setConfirming] = useState(false);

  if (!expense) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Không tìm thấy' }} />
        <Text style={styles.name}>Không tìm thấy khoản chi này.</Text>
      </View>
    );
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const share = total > 0 ? Math.round((expense.amount / total) * 100) : 0;

  // Biểu đồ chỉ lấy 8 khoản lớn nhất cho dễ đọc, luôn có khoản đang xem
  const top = [...expenses].sort((a, b) => b.amount - a.amount).slice(0, 8);
  const chartItems = top.some((e) => e.id === expense.id) ? top : [...top.slice(0, 7), expense];

  function onDelete() {
    if (!expense) return;
    setConfirming(false);
    if (isPaid(expense.id)) toggle(expense.id);
        // Hủy các lịch trả (và thông báo nhắc) của khoản này
    plans
      .filter((p) => p.expense.id === expense.id)
      .forEach((p) => {
        cancelReminder(p.notificationId);
        removePlan(p.id);
      });
    removeExpense(expense.id);
    toast.show(`Đã xóa: ${expense.title}`);
    router.back();
  }

  return (
    <>
      <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
        <Stack.Screen options={{ title: expense.title }} />

        {/* Ảnh từ mạng, có ảnh dự phòng khi không có mạng */}
        {imageFailed ? (
          <View style={[styles.photo, styles.photoFallback]}>
            <Ionicons name="receipt-outline" size={56} color={categoryColor(expense.category)} />
          </View>
        ) : (
          <Image
            source={{ uri: `https://picsum.photos/seed/expense${expense.id}/800/400` }}
            style={styles.photo}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        )}

        <Text style={styles.name}>{expense.title}</Text>
        <Text style={styles.category}>{expense.category} · {expense.date}</Text>
        <Text style={styles.category}>Nơi chi: {expense.place}</Text>
        <Text style={styles.amount}>{expense.amount.toLocaleString('vi-VN')} đ</Text>
        {!!expense.note && <Text style={styles.note}>{expense.note}</Text>}

        {expense.tags.length > 0 && (
          <View style={styles.tags}>
            {expense.tags.map((t) => (
              <View key={t} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
            ))}
          </View>
        )}

        <Text style={styles.section}>So với các khoản khác</Text>
        <AmountChart items={chartItems} highlightId={expense.id} />
        <Text style={styles.caption}>
          Khoản này chiếm {share}% tổng chi ({total.toLocaleString('vi-VN')} đ).
        </Text>

        <Pressable
          style={styles.btn}
          onPress={() => router.push({ pathname: '/plan/[id]', params: { id: expense.id } })}
        >
          <Text style={styles.btnText}>Đặt lịch trả</Text>
        </Pressable>

        <Pressable style={[styles.btn, styles.btnGhost]} onPress={() => toggle(expense.id)}>
          <Text style={[styles.btnText, styles.btnGhostText]}>
            {paid ? 'Bỏ đánh dấu đã trả' : 'Đánh dấu đã trả'}
          </Text>
        </Pressable>

        <View style={styles.actionsRow}>
          <Pressable
            style={[styles.btn, styles.btnGhost, styles.half]}
            onPress={() => router.push({ pathname: '/form', params: { id: expense.id } })}
          >
            <Text style={[styles.btnText, styles.btnGhostText]}>Sửa</Text>
          </Pressable>
          <Pressable
            style={[styles.btn, styles.btnDanger, styles.half]}
            onPress={() => setConfirming(true)}
          >
            <Text style={[styles.btnText, styles.btnDangerText]}>Xóa</Text>
          </Pressable>
        </View>
      </ScrollView>

      <ConfirmModal
        visible={confirming}
        title="Xóa khoản chi này?"
        message={`"${expense.title}" sẽ bị xóa khỏi danh sách và không khôi phục lại được.`}
        confirmLabel="Xóa"
        destructive
        onConfirm={onDelete}
        onCancel={() => setConfirming(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, gap: space.sm, paddingBottom: space.lg * 2 },
  photo: { width: '100%', height: 200, borderRadius: radius.card, marginBottom: space.sm },
  photoFallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#e8e8ed' },
  name: { fontSize: 30, fontWeight: '700', color: colors.ink },
  category: { fontSize: 16, color: colors.mute },
  amount: { fontSize: 20, color: colors.amount, fontWeight: '700' },
  note: { fontSize: 16, lineHeight: 24, color: colors.ink, marginTop: space.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.sm },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.box, backgroundColor: '#e8f1ff' },
  tagText: { color: colors.brand, fontWeight: '600' },
  section: { fontSize: 18, fontWeight: '700', color: colors.ink, marginTop: space.md },
  caption: { color: colors.mute },
  btn: { marginTop: space.lg, padding: space.md, borderRadius: radius.card, backgroundColor: colors.brand, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnGhost: { marginTop: space.sm, backgroundColor: '#e8f1ff' },
  btnGhostText: { color: colors.brand },
  actionsRow: { flexDirection: 'row', gap: space.sm },
  half: { flex: 1 },
  btnDanger: { marginTop: space.sm, backgroundColor: '#ffe8ec' },
  btnDangerText: { color: '#ff375f' },
});