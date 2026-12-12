import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePlans } from '../context/PlansContext';
import { colors, layout, space } from '../theme';

export default function ProfileScreen() {
  const { plans } = usePlans();

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Lịch đặt trả</Text>

      {plans.length === 0 && (
        <View style={styles.glassCard}>
          <View style={styles.topGloss} />
          <Text style={styles.empty}>Chưa có lịch đặt nào.</Text>
        </View>
      )}

      {plans.map((p) => {
        const perPerson = Math.round(p.expense.amount / p.people);
        return (
          <View key={p.id} style={styles.glassCard}>
            {/* Dải phản chiếu mỏng ở mép trên */}
            <View style={styles.topGloss} />

            <View style={styles.headerRow}>
              <Text style={styles.name}>{p.expense.title}</Text>
              <View style={styles.peoplePill}>
                <Ionicons name="people-outline" size={13} color={colors.mute} />
                <Text style={styles.peopleText}>{p.people}</Text>
              </View>
            </View>

            <View style={styles.amountRow}>
              <Text style={styles.amount}>
                {p.expense.amount.toLocaleString('vi-VN')} đ
              </Text>
              <Text style={styles.perPerson}>
                ({perPerson.toLocaleString('vi-VN')} đ/người)
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={15} color={colors.mute} />
              <Text style={styles.meta}>
                {new Date(p.when).toLocaleString('vi-VN')}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="person-outline" size={15} color={colors.mute} />
              <Text style={styles.meta}>
                {p.payee} · {p.phone}
              </Text>
            </View>

            {!!p.note && (
              <View style={styles.infoRow}>
                <Ionicons name="document-text-outline" size={15} color={colors.mute} />
                <Text style={styles.note}>{p.note}</Text>
              </View>
            )}

            {p.remind && (
              <View style={styles.remindRow}>
                <Ionicons name="notifications-outline" size={14} color={colors.brand} />
                <Text style={styles.remind}>Nhắc trước 30 phút</Text>
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: space.lg,
    paddingTop: layout.top,
    gap: space.md,
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 2,
  },
  empty: {
    color: colors.mute,
    textAlign: 'center',
    paddingVertical: space.md,
  },
  glassCard: {
    position: 'relative',
    overflow: 'hidden',
    padding: 16,
    borderRadius: 22,
    // Kính trắng xám trung tính, không pha xanh đậm để tránh lòe loẹt
    backgroundColor: 'rgba(248, 250, 252, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.9)',
    borderTopColor: '#ffffff',
    gap: 8,
    // Đổ bóng trung tính nhẹ tạo độ nổi
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  topGloss: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 1.5,
    backgroundColor: '#ffffff',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
  },
  peoplePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 99,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.8)',
  },
  peopleText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.ink,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.amount,
  },
  perPerson: {
    fontSize: 13,
    color: colors.mute,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(203, 213, 225, 0.45)',
    marginVertical: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  meta: {
    fontSize: 14,
    color: colors.mute,
  },
  note: {
    flex: 1,
    fontSize: 13,
    color: colors.ink,
  },
  remindRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    marginTop: 2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(203, 213, 225, 0.6)',
  },
  remind: {
    color: colors.brand,
    fontSize: 12,
    fontWeight: '600',
  },
});