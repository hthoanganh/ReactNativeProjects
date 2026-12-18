import { useCallback, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { GlassTopBar, LargeTitle, useScrollY } from '../components/CollapsingHeader';
import ConfirmModal from '../components/ConfirmModal';
import ExpenseCard from '../components/ExpenseCard';
import SwipeRow from '../components/SwipeRow';
import { EXPENSES } from '../data/expenses';
import { usePaid } from '../context/PaidContext';
import { useToast } from '../context/ToastContext';
import { colors, layout, space } from '../theme';

const TITLE = 'Đã trả';

export default function PaidScreen() {
  const { ids, isPaid, toggle, clear } = usePaid();
  const toast = useToast();
  const { scrollY, onScroll } = useScrollY();

  // Danh sách đang hiển thị: chụp lại mỗi lần mở tab, nên bỏ tick một khoản
  // thì nó vẫn nằm đó (ô trống) để bấm lại được, và chỉ biến mất lần mở sau.
  const idsRef = useRef(ids);
  idsRef.current = ids;
  const [shownIds, setShownIds] = useState<string[]>(ids);
  const [confirming, setConfirming] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setShownIds(idsRef.current);
    }, [])
  );

  const list = EXPENSES.filter((e) => shownIds.includes(e.id));

  function onToggle(id: string, title: string) {
    const wasPaid = isPaid(id);
    toggle(id);
    toast.show(wasPaid ? `Đã bỏ đánh dấu: ${title}` : `Đã đánh dấu lại: ${title}`);
  }

  // Vuốt để xóa: bỏ đánh dấu (nếu còn) và cho khoản biến khỏi danh sách ngay
  function onSwipeRemove(id: string, title: string) {
    if (isPaid(id)) toggle(id);
    setShownIds((prev) => prev.filter((x) => x !== id));
    toast.show(`Đã bỏ khỏi danh sách: ${title}`);
  }

  function onClear() {
    setConfirming(false);
    clear();
    setShownIds([]);
    toast.show('Đã bỏ đánh dấu tất cả');
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        style={{ backgroundColor: colors.bg }}
        contentContainerStyle={{
          padding: space.md,
          paddingTop: 0,
          paddingBottom: layout.bottom,
          gap: space.md,
          flexGrow: 1,
        }}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        <LargeTitle title={TITLE} />

        <View style={styles.headerRow}>
          <Text style={styles.section}>Đã trả · {ids.length}</Text>
          {ids.length > 0 && (
            <Pressable onPress={() => setConfirming(true)} hitSlop={10}>
              <Text style={styles.clear}>Xóa tất cả</Text>
            </Pressable>
          )}
        </View>

        {list.length > 0 && <Text style={styles.hint}>Vuốt sang trái để bỏ khỏi danh sách</Text>}

        {list.length === 0 && (
          <Text style={styles.empty}>Chưa có khoản nào. Bấm ô tick ở màn hình Khoản chi nhé.</Text>
        )}

        {list.map((expense) => (
          <SwipeRow
            key={expense.id}
            label="Bỏ"
            onDelete={() => onSwipeRemove(expense.id, expense.title)}
          >
            <ExpenseCard
              expense={expense}
              done={isPaid(expense.id)}
              onToggleDone={() => onToggle(expense.id, expense.title)}
              onPress={() =>
                router.push({ pathname: '/expense/[id]', params: { id: expense.id } })
              }
            />
          </SwipeRow>
        ))}
      </ScrollView>

      <GlassTopBar title={TITLE} scrollY={scrollY} />

      <ConfirmModal
        visible={confirming}
        title="Bỏ đánh dấu tất cả?"
        message="Các khoản chi vẫn được giữ, chỉ bỏ trạng thái đã trả của tất cả."
        confirmLabel="Bỏ đánh dấu"
        destructive
        onConfirm={onClear}
        onCancel={() => setConfirming(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  section: { fontSize: 18, fontWeight: '700', color: colors.ink },
  clear: { color: '#ff375f', fontWeight: '600' },
  hint: { color: colors.mute, fontSize: 13, marginTop: -8 },
  empty: { textAlign: 'center', color: colors.mute, marginTop: 80, fontSize: 16 },
});