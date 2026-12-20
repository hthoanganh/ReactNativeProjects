import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export interface BarRow {
  key: string;
  label: string;
  value: number; // quyết định độ dài thanh
  valueText: string; // chữ hiện bên phải
  color: string;
}

// Biểu đồ thanh ngang dựng từ View thường: thanh dài nhất chiếm hết chiều ngang
export default function BarList({ rows }: { rows: BarRow[] }) {
  const max = Math.max(...rows.map((r) => r.value), 1);

  return (
    <View style={styles.wrap}>
      {rows.map((r) => (
        <View key={r.key} style={{ gap: 6 }}>
          <View style={styles.head}>
            <Text style={styles.label} numberOfLines={1}>{r.label}</Text>
            <Text style={styles.value}>{r.valueText}</Text>
          </View>
          <View style={styles.track}>
            <View
              style={[
                styles.bar,
                { width: `${Math.max((r.value / max) * 100, 2)}%`, backgroundColor: r.color },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
  label: { flex: 1, fontWeight: '600', color: colors.ink },
  value: { color: colors.mute, fontSize: 13 },
  track: { height: 10, borderRadius: 5, backgroundColor: '#e0e0e5', overflow: 'hidden' },
  bar: { height: '100%', borderRadius: 5 },
});