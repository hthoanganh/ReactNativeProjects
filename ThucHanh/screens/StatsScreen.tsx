import { StyleSheet, Text, View } from 'react-native';
import { EXPENSES } from '../data/expenses';
import { usePaid } from '../context/PaidContext';
import { colors, layout, radius, shadow, space } from '../theme';

const fmt = (n: number) => n.toLocaleString('vi-VN') + ' đ';

export default function StatsScreen() {
  const { ids } = usePaid();

  const total = EXPENSES.reduce((sum, e) => sum + e.amount, 0);
  const paid = EXPENSES.filter((e) => ids.includes(e.id)).reduce((sum, e) => sum + e.amount, 0);

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.label}>Tổng các khoản chi</Text>
        <Text style={styles.value}>{fmt(total)}</Text>
      </View>
      <View style={styles.box}>
        <Text style={styles.label}>Đã trả ({ids.length}/{EXPENSES.length} khoản)</Text>
        <Text style={[styles.value, { color: colors.ok }]}>{fmt(paid)}</Text>
      </View>
      <View style={styles.box}>
        <Text style={styles.label}>Còn phải trả</Text>
        <Text style={[styles.value, { color: colors.amount }]}>{fmt(total - paid)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.md,
    paddingTop: layout.top,
    gap: space.md,
    backgroundColor: colors.bg,
  },
  box: {
    padding: space.md,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    ...shadow,
  },
  label: { color: colors.mute },
  value: { marginTop: 4, fontSize: 24, fontWeight: '700', color: colors.ink },
});