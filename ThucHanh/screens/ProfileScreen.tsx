import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePlans } from '../context/PlansContext';
import { colors, layout, radius, space } from '../theme';

export default function ProfileScreen() {
  const { plans } = usePlans();

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Lịch đặt trả</Text>
      {plans.length === 0 && <Text style={styles.empty}>Chưa có lịch đặt nào.</Text>}
      {plans.map((p) => {
        const perPerson = Math.round(p.expense.amount / p.people);
        return (
          <View key={p.id} style={styles.card}>
            <Text style={styles.name}>{p.expense.title}</Text>
            <Text style={styles.amount}>
              {p.expense.amount.toLocaleString('vi-VN')} đ ({perPerson.toLocaleString('vi-VN')} đ/người)
            </Text>
            <Text style={styles.meta}>
              {new Date(p.when).toLocaleString('vi-VN')} · {p.people} người
            </Text>
            <Text style={styles.meta}>
              Người nhận: {p.payee} · {p.phone}
            </Text>
            {!!p.note && <Text style={styles.note}>Ghi chú: {p.note}</Text>}
            {p.remind && <Text style={styles.remind}>🔔 Nhắc lịch trước 30 phút</Text>}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, paddingTop: layout.top, gap: space.md, flexGrow: 1 },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  empty: { color: colors.mute },
  card: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: 4,
    borderWidth: 1,
    borderColor: colors.line,
  },
  name: { fontSize: 18, fontWeight: '600', color: colors.ink },
  amount: { fontSize: 15, fontWeight: '600', color: colors.amount },
  meta: { color: colors.mute },
  note: { color: colors.ink, marginTop: 2 },
  remind: { color: colors.brand, fontSize: 13, fontWeight: '500', marginTop: 2 },
});