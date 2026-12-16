import { StyleSheet, Text, View } from 'react-native';
import { categoryColor, colors } from '../theme';
import type { Expense } from '../types';

interface AmountChartProps {
  items: Expense[];
  highlightId: string;
}

const CHART_HEIGHT = 140;

// Biểu đồ cột đứng dựng từ View thường: cột cao theo số tiền, cột đang xem tô màu xanh
export default function AmountChart({ items, highlightId }: AmountChartProps) {
  const max = Math.max(...items.map((i) => i.amount), 1);

  return (
    <View style={styles.row}>
      {items.map((item) => {
        const active = item.id === highlightId;
        const h = Math.max((item.amount / max) * CHART_HEIGHT, 6);
        return (
          <View key={item.id} style={styles.col}>
            <Text style={[styles.value, active && styles.valueActive]}>
              {Math.round(item.amount / 1000)}k
            </Text>
            <View style={styles.barArea}>
              <View
                style={[
                  styles.bar,
                  { height: h, backgroundColor: active ? colors.brand : '#d1d1d6' },
                ]}
              />
            </View>
            {/* Chấm màu theo danh mục, chữ cái đầu của tên khoản chi */}
            <View
              style={[
                styles.tag,
                { backgroundColor: categoryColor(item.category) },
                !active && { opacity: 0.55 },
              ]}
            >
              <Text style={styles.tagText}>{item.title[0]}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  col: { flex: 1, alignItems: 'center', gap: 6 },
  value: { fontSize: 12, color: colors.mute, fontWeight: '600' },
  valueActive: { color: colors.brand, fontWeight: '800' },
  barArea: { height: CHART_HEIGHT, width: '100%', justifyContent: 'flex-end', alignItems: 'center' },
  bar: { width: '70%', borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  tag: { width: 24, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  tagText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});