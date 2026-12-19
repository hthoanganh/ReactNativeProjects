import { createElement, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useExpenses } from '../data/expensesStore';
import { categoryColor, colors, layout, radius, shadow, space } from '../theme';

// react-native-maps không chạy trên web, nên nhúng bản đồ OpenStreetMap bằng iframe
function osmUrl(lat: number, lng: number) {
  const dLng = 0.012;
  const dLat = 0.008;
  const bbox = `${lng - dLng},${lat - dLat},${lng + dLng},${lat + dLat}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
}

export default function MapScreen() {
  const EXPENSES = useExpenses();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = EXPENSES.find((e) => e.id === selectedId) ?? EXPENSES[0];

  if (!selected) {
    return (
      <View style={styles.empty}>
        <Text style={styles.note}>Chưa có khoản chi nào để hiện trên bản đồ.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{
        padding: space.md,
        paddingTop: layout.top,
        paddingBottom: layout.bottom,
        gap: space.md,
      }}
    >
      <View style={styles.mapBox}>
        {createElement('iframe', {
          key: selected.id,
          src: osmUrl(selected.lat, selected.lng),
          title: `Bản đồ ${selected.place}`,
          style: { width: '100%', height: '100%', border: 0 },
        })}
      </View>

      <Text style={styles.note}>
        Bấm một khoản chi để xem vị trí trên bản đồ. Bản đồ nhiều ghim chỉ có trên điện thoại / giả lập.
      </Text>

      {EXPENSES.map((expense) => {
        const active = expense.id === selected.id;
        return (
          <Pressable
            key={expense.id}
            onPress={() => setSelectedId(expense.id)}
            style={[styles.card, active && styles.cardActive]}
          >
            <View style={[styles.pin, { backgroundColor: categoryColor(expense.category) }]}>
              <Text style={styles.pinText}>📍</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{expense.title}</Text>
              <Text style={styles.place}>
                {expense.place} · {expense.amount.toLocaleString('vi-VN')} đ
              </Text>
            </View>
            <Pressable
              style={styles.btn}
              onPress={() =>
                Linking.openURL(`https://www.google.com/maps?q=${expense.lat},${expense.lng}`)
              }
            >
              <Text style={styles.btnText}>Google Maps</Text>
            </Pressable>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  mapBox: {
    height: 280,
    borderRadius: radius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  note: { color: colors.mute, lineHeight: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    ...shadow,
  },
  cardActive: { borderColor: colors.brand, borderWidth: 2 },
  pin: { width: 44, height: 44, borderRadius: radius.box, alignItems: 'center', justifyContent: 'center' },
  pinText: { fontSize: 20 },
  title: { fontSize: 16, fontWeight: '600', color: colors.ink },
  place: { color: colors.mute },
  btn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.box, backgroundColor: colors.brand },
  btnText: { color: '#fff', fontWeight: '600' },
});