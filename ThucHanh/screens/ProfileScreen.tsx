import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassTopBar, LargeTitle, useScrollY } from '../components/CollapsingHeader';
import { usePlans } from '../context/PlansContext';
import { categoryColor, colors, layout, radius, shadow, space } from '../theme';

const TITLE = 'Tôi';

export default function ProfileScreen() {
  const { plans } = usePlans();
  const { scrollY, onScroll } = useScrollY();

  return (
    <View style={styles.screen}>
      <ScrollView
        style={{ backgroundColor: colors.bg }}
        contentContainerStyle={styles.container}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        <LargeTitle title={TITLE} />

        <Text style={styles.section}>Lịch đặt trả · {plans.length}</Text>

        {plans.length === 0 && (
          <View style={styles.card}>
            <Text style={styles.empty}>
              Chưa có lịch nào. Vào chi tiết một khoản chi và bấm "Đặt lịch trả".
            </Text>
          </View>
        )}

        {plans.map((p) => {
          const perPerson = Math.round(p.expense.amount / p.people);
          return (
            <View key={p.id} style={styles.card}>
              <View style={styles.headerRow}>
                <View style={[styles.avatar, { backgroundColor: categoryColor(p.expense.category) }]}>
                  <Text style={styles.avatarText}>{p.expense.title[0]}</Text>
                </View>

                <View style={styles.headerInfo}>
                  <Text style={styles.name} numberOfLines={1}>{p.expense.title}</Text>
                  <Text style={styles.category}>{p.expense.category}</Text>
                </View>

                <View style={styles.peoplePill}>
                  <Ionicons name="people-outline" size={14} color={colors.mute} />
                  <Text style={styles.peopleText}>{p.people}</Text>
                </View>
              </View>

              <View style={styles.amountRow}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{p.expense.amount.toLocaleString('vi-VN')} đ</Text>
                </View>
                <Text style={styles.perPerson}>{perPerson.toLocaleString('vi-VN')} đ/người</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <Ionicons name="time-outline" size={16} color={colors.mute} />
                <Text style={styles.meta}>{new Date(p.when).toLocaleString('vi-VN')}</Text>
              </View>

              <View style={styles.infoRow}>
                <Ionicons name="person-outline" size={16} color={colors.mute} />
                <Text style={styles.meta}>{p.payee} · {p.phone}</Text>
              </View>

              {!!p.note && (
                <View style={styles.infoRow}>
                  <Ionicons name="document-text-outline" size={16} color={colors.mute} />
                  <Text style={[styles.meta, { flex: 1 }]}>{p.note}</Text>
                </View>
              )}

              {p.remind && (
                <View style={styles.remind}>
                  <Ionicons name="notifications-outline" size={14} color={colors.brand} />
                  <Text style={styles.remindText}>Nhắc trước 30 phút</Text>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>

      <GlassTopBar title={TITLE} scrollY={scrollY} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  container: {
    padding: space.md,
    paddingTop: 0,
    paddingBottom: layout.bottom,
    gap: space.md,
    flexGrow: 1,
  },
  section: { fontSize: 18, fontWeight: '700', color: colors.ink },
  empty: { color: colors.mute, lineHeight: 22 },

  card: {
    padding: space.md,
    gap: 8,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    ...shadow,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.box,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerInfo: { flex: 1 },
  name: { fontSize: 17, fontWeight: '600', color: colors.ink },
  category: { color: colors.mute },
  peoplePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.box,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.line,
  },
  peopleText: { fontSize: 12, fontWeight: '600', color: colors.ink },

  amountRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.box,
    backgroundColor: '#fff4e0',
  },
  badgeText: { color: colors.amount, fontWeight: '600', fontSize: 13 },
  perPerson: { color: colors.mute, fontSize: 13 },

  divider: { height: 1, backgroundColor: colors.line, marginVertical: 2 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  meta: { fontSize: 14, color: colors.mute },

  remind: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    marginTop: 2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.box,
    backgroundColor: '#e8f1ff',
  },
  remindText: { color: colors.brand, fontSize: 12, fontWeight: '600' },
});