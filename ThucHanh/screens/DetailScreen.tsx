import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import AmountChart from '../components/AmountChart';
import { usePaid } from '../context/PaidContext';
import { categoryColor, colors, radius, space } from '../theme';
import { EXPENSES } from '../data/expenses';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const expense = EXPENSES.find((item) => item.id === id);
  const { isPaid, toggle } = usePaid();
  const paid = expense ? isPaid(expense.id) : false;
  const [imageFailed, setImageFailed] = useState(false);

  if (!expense) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Không tìm thấy' }} />
        <Text style={styles.name}>Không tìm thấy khoản chi này.</Text>
      </View>
    );
  }

  const total = EXPENSES.reduce((sum, e) => sum + e.amount, 0);
  const share = Math.round((expense.amount / total) * 100);

  return (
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
      <Text style={styles.note}>{expense.note}</Text>

      <View style={styles.tags}>
        {expense.tags.map((t) => (
          <View key={t} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
        ))}
      </View>

      <Text style={styles.section}>So với các khoản khác</Text>
      <AmountChart items={EXPENSES} highlightId={expense.id} />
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
    </ScrollView>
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
});