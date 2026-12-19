import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import ActionSheet from '../components/ActionSheet';
import { GlassTopBar, LargeTitle, useScrollY } from '../components/CollapsingHeader';
import ExpenseCard from '../components/ExpenseCard';
import Chip from '../components/Chip';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ProgressBar from '../components/ProgressBar';
import SkeletonCard from '../components/SkeletonCard';
import { TAGS } from '../data/expenses';
import { useExpenses } from '../data/expensesStore';
import { fetchExpensesPage } from '../services/api';
import useUserLocation from '../hooks/useUserLocation';
import { distanceKm } from '../utils/distance';
import { shareExpense } from '../utils/share';
import { usePaid } from '../context/PaidContext';
import { useToast } from '../context/ToastContext';
import { colors, layout, radius, space } from '../theme';
import type { Expense, ExpenseWithDistance } from '../types';

type SortBy = 'amountDesc' | 'amountAsc' | 'name' | 'near';

const TITLE = 'Khoản chi';

export default function HomeScreen() {
  const { isPaid, toggle } = usePaid();
  const { coords } = useUserLocation();
  const toast = useToast();
  const { scrollY, onScroll } = useScrollY();
  const stored = useExpenses(); // danh sách trong kho dữ liệu

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true); // true until the first page arrives
  const [progress, setProgress] = useState(0); // 0..1 across all pages
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState('');
  const [sheetExpense, setSheetExpense] = useState<ExpenseWithDistance | null>(null);

  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortBy>('amountDesc');

  // Load page by page so the user sees data (and progress) early
  const load = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);
      setProgress(0);
      let page = 1;
      let totalPages = 1;
      let all: Expense[] = [];
      while (page <= totalPages) {
        const res = await fetchExpensesPage(page);
        totalPages = res.totalPages;
        all = [...all, ...res.items];
        setExpenses(all);
        setProgress(page / totalPages);
        setLoading(false);
        page += 1;
      }
      setUpdatedAt(new Date().toLocaleTimeString('vi-VN'));
    } catch (e) {
      setError('Không tải được dữ liệu.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Thêm / sửa / xóa khoản chi xong thì danh sách cập nhật ngay (bỏ qua lần đầu vì load() lo)
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    setExpenses(stored);
  }, [stored]);

  // Add a km field once we know where the user is
  const withDistance = useMemo(
    () =>
      expenses.map((e): ExpenseWithDistance => ({ ...e, km: coords ? distanceKm(coords, e) : null })),
    [expenses, coords]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = withDistance.filter((e) => e.title.toLowerCase().includes(q));
    if (tag) list = list.filter((e) => e.tags.includes(tag));

    const byAmountDesc = (a: ExpenseWithDistance, b: ExpenseWithDistance) => b.amount - a.amount;
    const byAmountAsc = (a: ExpenseWithDistance, b: ExpenseWithDistance) => a.amount - b.amount;
    const byName = (a: ExpenseWithDistance, b: ExpenseWithDistance) =>
      a.title.localeCompare(b.title, 'vi');
    const byNear = (a: ExpenseWithDistance, b: ExpenseWithDistance) =>
      (a.km ?? Infinity) - (b.km ?? Infinity);
    const compare = { amountDesc: byAmountDesc, amountAsc: byAmountAsc, name: byName, near: byNear }[
      sortBy
    ];

    return [...list].sort(compare);
  }, [withDistance, query, tag, sortBy]);

  // Top 4 biggest expenses for the carousel
  const featured = useMemo(
    () => [...expenses].sort((a, b) => b.amount - a.amount).slice(0, 4),
    [expenses]
  );

  const goDetail = (id: string) => router.push({ pathname: '/expense/[id]', params: { id } });
  const goAdd = () => router.push({ pathname: '/form' });

  if (loading) {
    return (
      <View style={[styles.screen, { padding: space.md, gap: space.md }]}>
        <LargeTitle title={TITLE} />
        {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retry} onPress={() => load()}>
          <Text style={styles.retryText}>Thử lại</Text>
        </Pressable>
      </View>
    );
  }

  const header = (
    <View style={styles.header}>
      <LargeTitle title={TITLE} />

      {progress < 1 && (
        <View style={{ gap: 6 }}>
          <ProgressBar value={progress} />
          <Text style={styles.progressText}>Đang tải {Math.round(progress * 100)}%</Text>
        </View>
      )}

      <FeaturedCarousel items={featured} />

      <View style={styles.refreshRow}>
        <Text style={styles.updated}>
          {updatedAt ? `Cập nhật lúc ${updatedAt}` : 'Đang cập nhật...'}
        </Text>
        <Chip label={refreshing ? 'Đang tải...' : '↻ Làm mới'} onPress={() => load(true)} />
      </View>

      <TextInput
        style={styles.search}
        placeholder="Tìm khoản chi..."
        placeholderTextColor={colors.mute}
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing"
      />
      <View style={styles.row}>
        {TAGS.map((t) => (
          <Chip key={t} label={t} active={tag === t} onPress={() => setTag(tag === t ? null : t)} />
        ))}
      </View>
      <View style={styles.row}>
        <Chip label="Tiền cao" active={sortBy === 'amountDesc'} onPress={() => setSortBy('amountDesc')} />
        <Chip label="Tiền thấp" active={sortBy === 'amountAsc'} onPress={() => setSortBy('amountAsc')} />
        <Chip label="Tên A-Z" active={sortBy === 'name'} onPress={() => setSortBy('name')} />
        {coords && <Chip label="Gần tôi" active={sortBy === 'near'} onPress={() => setSortBy('near')} />}
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.section}>Tất cả khoản chi · {visible.length}</Text>
        <Pressable style={styles.addBtn} onPress={goAdd}>
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={styles.addText}>Thêm</Text>
        </Pressable>
      </View>
      <Text style={styles.tip}>Giữ lâu một khoản chi để mở thêm hành động</Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        style={{ backgroundColor: colors.bg }}
        contentContainerStyle={styles.list}
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseCard
            expense={item}
            done={isPaid(item.id)}
            onToggleDone={() => toggle(item.id)}
            onPress={() => goDetail(item.id)}
            onLongPress={() => setSheetExpense(item)}
          />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {expenses.length === 0
              ? 'Chưa có khoản chi nào. Bấm "Thêm" để tạo khoản đầu tiên.'
              : 'Không có khoản chi phù hợp.'}
          </Text>
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} />}
        keyboardShouldPersistTaps="handled"
        onScroll={onScroll}
        scrollEventThrottle={16}
      />

      {/* Thanh kính nằm trên cùng, hiện dần khi tiêu đề lớn trôi lên */}
      <GlassTopBar title={TITLE} scrollY={scrollY} />

      <ActionSheet
        visible={sheetExpense !== null}
        title={sheetExpense?.title}
        onClose={() => setSheetExpense(null)}
        actions={
          sheetExpense
            ? [
                { label: 'Xem chi tiết', onPress: () => goDetail(sheetExpense.id) },
                {
                  label: 'Sửa khoản chi',
                  onPress: () => router.push({ pathname: '/form', params: { id: sheetExpense.id } }),
                },
                {
                  label: 'Đặt lịch trả',
                  onPress: () =>
                    router.push({ pathname: '/plan/[id]', params: { id: sheetExpense.id } }),
                },
                {
                  label: isPaid(sheetExpense.id) ? 'Bỏ đánh dấu đã trả' : 'Đánh dấu đã trả',
                  onPress: () => {
                    toggle(sheetExpense.id);
                    toast.show(
                      isPaid(sheetExpense.id) ? 'Đã bỏ đánh dấu đã trả' : 'Đã đánh dấu đã trả'
                    );
                  },
                },
                {
                  label: 'Chia sẻ',
                  onPress: async () => {
                    const msg = await shareExpense(sheetExpense);
                    if (msg) toast.show(msg);
                  },
                },
              ]
            : []
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  errorText: { fontSize: 16, color: colors.mute },
  retry: {
    marginTop: space.md,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: radius.box,
    backgroundColor: colors.brand,
  },
  retryText: { color: '#ba1515', fontWeight: '600' },
  // Khoảng đệm phía trên do LargeTitle tự lo (đã tính vùng an toàn)
  list: { padding: space.md, paddingTop: 0, paddingBottom: layout.bottom, gap: space.md },
  header: { gap: space.md, marginBottom: space.sm },
  progressText: { color: colors.mute, fontSize: 13 },
  refreshRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  updated: { color: colors.mute },
  search: {
    padding: 12,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    fontSize: 16,
    color: colors.ink,
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  sectionRow: {
    marginTop: space.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  section: { fontSize: 18, fontWeight: '700', color: colors.ink },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.box,
    backgroundColor: colors.brand,
  },
  addText: { color: '#fff', fontWeight: '700' },
  tip: { marginTop: -8, color: colors.mute, fontSize: 13 },
  empty: { textAlign: 'center', color: colors.mute, marginTop: 40, fontSize: 16 },
});