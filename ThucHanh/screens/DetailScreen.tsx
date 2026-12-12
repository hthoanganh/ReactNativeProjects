import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { usePaid } from '../context/PaidContext';
import { usePlans } from '../context/PlansContext';
import { colors, radius, space } from '../theme';
import { EXPENSES } from '../data/expenses';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const expense = EXPENSES.find((item) => item.id === id);
  const { isPaid, toggle } = usePaid();
  const { plans } = usePlans();

  const paid = expense ? isPaid(expense.id) : false;
  const hasPlan = expense ? plans.some((p) => p.expense.id === expense.id) : false;

  if (!expense) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Không tìm thấy' }} />
        <Text style={styles.name}>Không tìm thấy khoản chi này.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: expense.title }} />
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

      <Pressable
        style={[styles.btn, hasPlan && styles.btnDone]}
        onPress={() => router.push({ pathname: '/plan/[id]', params: { id: expense.id } })}
      >
        <Text style={styles.btnText}>
          {hasPlan ? 'Đã đặt lịch trả (Đặt thêm)' : 'Đặt lịch trả'}
        </Text>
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
  container: { padding: space.lg, gap: space.sm },
  name: { fontSize: 30, fontWeight: '700', color: colors.ink },
  category: { fontSize: 16, color: colors.mute },
  amount: { fontSize: 20, color: colors.amount, fontWeight: '700' },
  note: { fontSize: 16, lineHeight: 24, color: colors.ink, marginTop: space.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.sm },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.box, backgroundColor: '#e8f1ff' },
  tagText: { color: colors.brand, fontWeight: '600' },
  btn: { marginTop: space.lg, padding: space.md, borderRadius: radius.card, backgroundColor: colors.brand, alignItems: 'center' },
  btnDone: { backgroundColor: '#2e7d32' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnGhost: { marginTop: space.sm, backgroundColor: '#e8f1ff' },
  btnGhostText: { color: colors.brand },
});