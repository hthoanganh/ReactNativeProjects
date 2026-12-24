import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import BarList from '../components/BarList';
import BudgetModal from '../components/BudgetModal';
import { GlassTopBar, LargeTitle, useScrollY } from '../components/CollapsingHeader';
import ProgressBar from '../components/ProgressBar';
import { useExpenses } from '../data/expensesStore';
import { useBudget } from '../context/BudgetContext';
import { usePaid } from '../context/PaidContext';
import { useToast } from '../context/ToastContext';
import { budgetLevel, currentMonth, spentInMonth } from '../utils/budget';
import { byCategory, byMonth } from '../utils/stats';
import { categoryColor, colors, layout, radius, shadow, space } from '../theme';
import ResetDataButton from '../components/ResetDataButton';

const TITLE = 'Thống kê';
const fmt = (n: number) => n.toLocaleString('vi-VN') + ' đ';

export default function StatsScreen() {
  const expenses = useExpenses();
  const { ids } = usePaid();
  const { budget, setBudget } = useBudget();
  const toast = useToast();
  const { scrollY, onScroll } = useScrollY();
  const [editing, setEditing] = useState(false);

  const paidList = expenses.filter((e) => ids.includes(e.id));
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const paid = paidList.reduce((sum, e) => sum + e.amount, 0);
  const average = expenses.length > 0 ? Math.round(total / expenses.length) : 0;
  const biggest = [...expenses].sort((a, b) => b.amount - a.amount)[0];

  const categories = byCategory(expenses);
  const months = byMonth(expenses);

  // Ngân sách của tháng hiện tại
  const month = currentMonth();
  const spentMonth = spentInMonth(expenses, month);
  const level = budgetLevel(spentMonth, budget);
  const levelColor = level === 'over' ? '#ff375f' : level === 'warn' ? '#ff9f0a' : colors.ok;
  const ratio = budget > 0 ? spentMonth / budget : 0;

  function onSaveBudget(value: number) {
    setEditing(false);
    setBudget(value);
    toast.show(value > 0 ? 'Đã đặt ngân sách tháng' : 'Đã xóa ngân sách tháng');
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

        {/* Ngân sách tháng */}
        <View style={styles.box}>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Ngân sách tháng {month}</Text>
            <Pressable onPress={() => setEditing(true)} hitSlop={10}>
              <Text style={styles.link}>{budget > 0 ? 'Sửa' : 'Đặt ngân sách'}</Text>
            </Pressable>
          </View>

          {budget > 0 ? (
            <>
              <Text style={[styles.value, { color: levelColor }]}>
                {fmt(spentMonth)} / {fmt(budget)}
              </Text>
              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { width: `${Math.min(ratio, 1) * 100}%`, backgroundColor: levelColor },
                  ]}
                />
              </View>
              <Text style={[styles.small, level !== 'ok' && { color: levelColor, fontWeight: '600' }]}>
                {level === 'over'
                  ? `Đã vượt ngân sách ${fmt(spentMonth - budget)}`
                  : `Còn lại ${fmt(budget - spentMonth)} (đã dùng ${Math.round(ratio * 100)}%)`}
              </Text>
            </>
          ) : (
            <Text style={[styles.small, { marginTop: 4 }]}>
              Chưa đặt ngân sách. Tháng này bạn đã chi {fmt(spentMonth)}.
            </Text>
          )}
        </View>

        <View style={styles.box}>
          <Text style={styles.label}>Tổng các khoản chi ({expenses.length} khoản)</Text>
          <Text style={styles.value}>{fmt(total)}</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.label}>Đã trả ({paidList.length}/{expenses.length} khoản)</Text>
          <Text style={[styles.value, { color: colors.ok }]}>{fmt(paid)}</Text>
          <View style={{ marginTop: space.sm, gap: 6 }}>
            <ProgressBar value={total > 0 ? paid / total : 0} />
            <Text style={styles.small}>
              Đã trả {total > 0 ? Math.round((paid / total) * 100) : 0}% tổng số tiền
            </Text>
          </View>
        </View>

        <View style={styles.box}>
          <Text style={styles.label}>Còn phải trả</Text>
          <Text style={[styles.value, { color: colors.amount }]}>{fmt(total - paid)}</Text>
        </View>

        {expenses.length === 0 ? (
          <Text style={styles.empty}>Chưa có khoản chi nào để thống kê.</Text>
        ) : (
          <>
            <View style={styles.twoCols}>
              <View style={[styles.box, { flex: 1 }]}>
                <Text style={styles.label}>Khoản lớn nhất</Text>
                <Text style={styles.valueSmall} numberOfLines={1}>{biggest.title}</Text>
                <Text style={styles.small}>{fmt(biggest.amount)}</Text>
              </View>
              <View style={[styles.box, { flex: 1 }]}>
                <Text style={styles.label}>Trung bình mỗi khoản</Text>
                <Text style={styles.valueSmall}>{fmt(average)}</Text>
              </View>
            </View>

            <Text style={styles.section}>Chi theo danh mục</Text>
            <View style={styles.box}>
              <BarList
                rows={categories.map((g) => ({
                  key: g.label,
                  label: `${g.label} · ${g.count} khoản`,
                  value: g.total,
                  valueText: `${fmt(g.total)} · ${Math.round((g.total / total) * 100)}%`,
                  color: categoryColor(g.label),
                }))}
              />
            </View>

            {months.length > 0 && (
              <>
                <Text style={styles.section}>Theo tháng</Text>
                <View style={styles.box}>
                  <BarList
                    rows={months.map((g) => ({
                      key: g.label,
                      label: `Tháng ${g.label}`,
                      value: g.total,
                      valueText: `${fmt(g.total)} · ${g.count} khoản`,
                      color: colors.brand,
                    }))}
                  />
                </View>
              </>
            )}
          </>
        )}
                <ResetDataButton />
      </ScrollView>

      <GlassTopBar title={TITLE} scrollY={scrollY} />

      <BudgetModal
        visible={editing}
        current={budget}
        onSave={onSaveBudget}
        onCancel={() => setEditing(false)}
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
  },
  box: {
    padding: space.md,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    ...shadow,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  link: { color: colors.brand, fontWeight: '700' },
  track: { height: 10, borderRadius: 5, backgroundColor: '#e0e0e5', overflow: 'hidden', marginVertical: 8 },
  fill: { height: '100%', borderRadius: 5 },
  twoCols: { flexDirection: 'row', gap: space.md },
  label: { color: colors.mute },
  value: { marginTop: 4, fontSize: 24, fontWeight: '700', color: colors.ink },
  valueSmall: { marginTop: 4, fontSize: 17, fontWeight: '700', color: colors.ink },
  small: { color: colors.mute, fontSize: 13 },
  section: { marginTop: space.sm, fontSize: 18, fontWeight: '700', color: colors.ink },
  empty: { textAlign: 'center', color: colors.mute, marginTop: 40, fontSize: 16 },
});