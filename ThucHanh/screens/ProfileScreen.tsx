import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassTopBar, LargeTitle, useScrollY } from '../components/CollapsingHeader';
import ConfirmModal from '../components/ConfirmModal';
import { usePlans } from '../context/PlansContext';
import { useToast } from '../context/ToastContext';
import { cancelReminder, sendTestNotification } from '../utils/reminders';
import { categoryColor, colors, layout, radius, shadow, space } from '../theme';
import type { PaymentPlan } from '../types';

const TITLE = 'Tôi';

export default function ProfileScreen() {
  const { plans, remove } = usePlans();
  const toast = useToast();
  const { scrollY, onScroll } = useScrollY();
  const [target, setTarget] = useState<PaymentPlan | null>(null); // lịch đang chờ xác nhận hủy

  async function onCancelPlan() {
    if (!target) return;
    const plan = target;
    setTarget(null);
    await cancelReminder(plan.notificationId);
    remove(plan.id);
    toast.show(`Đã hủy lịch: ${plan.expense.title}`);
  }

  async function onTest() {
    const result = await sendTestNotification();
    toast.show(result.id ? 'Sẽ có thông báo sau 5 giây' : `Không gửi được (${result.reason})`);
  }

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

              <View style={styles.footerRow}>
                {p.remind ? (
                  <View style={[styles.remind, !p.notificationId && styles.remindOff]}>
                    <Ionicons
                      name={p.notificationId ? 'notifications' : 'notifications-off-outline'}
                      size={14}
                      color={p.notificationId ? colors.brand : colors.mute}
                    />
                    <Text style={[styles.remindText, !p.notificationId && { color: colors.mute }]}>
                      {p.notificationId ? 'Nhắc trước 30 phút' : 'Chưa đặt được nhắc lịch'}
                    </Text>
                  </View>
                ) : (
                  <View />
                )}
                <Pressable onPress={() => setTarget(p)} hitSlop={10}>
                  <Text style={styles.cancel}>Hủy lịch</Text>
                </Pressable>
              </View>
            </View>
          );
        })}

        <Text style={styles.section}>Thông báo</Text>
        <Pressable style={styles.testBtn} onPress={onTest}>
          <Ionicons name="notifications-outline" size={18} color={colors.brand} />
          <Text style={styles.testText}>Gửi thông báo thử (5 giây)</Text>
        </Pressable>
        <Text style={styles.hint}>
          Dùng để kiểm tra quyền thông báo. Trên web chưa hỗ trợ.
        </Text>
      </ScrollView>

      <GlassTopBar title={TITLE} scrollY={scrollY} />

      <ConfirmModal
        visible={target !== null}
        title="Hủy lịch này?"
        message={target ? `"${target.expense.title}" sẽ bị xóa khỏi danh sách và thông báo nhắc cũng bị hủy.` : ''}
        confirmLabel="Hủy lịch"
        destructive
        onConfirm={onCancelPlan}
        onCancel={() => setTarget(null)}
      />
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
  hint: { color: colors.mute, fontSize: 13 },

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

  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  remind: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.box,
    backgroundColor: '#e8f1ff',
  },
  remindOff: { backgroundColor: '#e8e8ed' },
  remindText: { color: colors.brand, fontSize: 12, fontWeight: '600' },
  cancel: { color: '#ff375f', fontWeight: '600' },

  testBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: '#e8f1ff',
  },
  testText: { color: colors.brand, fontWeight: '600', fontSize: 16 },
});