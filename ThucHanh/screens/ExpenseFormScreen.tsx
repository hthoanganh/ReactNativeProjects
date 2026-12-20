import { useBudget } from '../context/BudgetContext';
import { monthOf, spentInMonth } from '../utils/budget';
import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import Chip from '../components/Chip';
import DateTimeField from '../components/DateTimeField';
import { CATEGORIES } from '../data/categories';
import { TAGS } from '../data/expenses';
import { addExpense, updateExpense, useExpenses } from '../data/expensesStore';
import type { ExpenseInput } from '../data/expensesStore';
import { useToast } from '../context/ToastContext';
import useUserLocation from '../hooks/useUserLocation';
import { formatDate, parseDate } from '../utils/dates';
import { validateExpense } from '../utils/validateExpense';
import { colors, radius, space } from '../theme';

interface FieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

// Label + input + error message in one block
function Field({ label, error, children }: FieldProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const AREA = { lat: 10.4602, lng: 105.6331 };

// Khoản chi chưa có vị trí: rải ngẫu nhiên quanh Cao Lãnh để các ghim không chồng lên nhau
const around = () => ({
  lat: AREA.lat + (Math.random() - 0.5) * 0.02,
  lng: AREA.lng + (Math.random() - 0.5) * 0.02,
});

export default function ExpenseFormScreen() {
  // Có id trên đường dẫn thì là sửa, không có thì là thêm mới
  const { id } = useLocalSearchParams<{ id?: string }>();
  const expenses = useExpenses();
  const toast = useToast();
  const { budget } = useBudget();
  const { coords } = useUserLocation();
  const existing = id ? expenses.find((e) => e.id === id) : undefined;
  const editing = !!existing;

  const [title, setTitle] = useState(existing?.title ?? '');
  const [amount, setAmount] = useState(existing ? String(existing.amount) : '');
  const [category, setCategory] = useState(existing?.category ?? CATEGORIES[0]);
  const [when, setWhen] = useState(existing ? parseDate(existing.date) : new Date());
  const [place, setPlace] = useState(existing?.place ?? '');
  const [note, setNote] = useState(existing?.note ?? '');
  const [tags, setTags] = useState<string[]>(existing?.tags ?? []);
  const [useHere, setUseHere] = useState(false);
  const [submitted, setSubmitted] = useState(false); // show errors only after the first try

  if (id && !existing) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Không tìm thấy' }} />
        <Text style={styles.title}>Không tìm thấy khoản chi này.</Text>
      </View>
    );
  }

  const errors = validateExpense({ title, amount });
  const shown = submitted ? errors : {};
  const n = Number(amount);

  function toggleTag(t: string) {
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  }

  function onSubmit() {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    // Giữ vị trí cũ khi sửa; bật công tắc thì lấy vị trí hiện tại; còn lại rải quanh Cao Lãnh
    const base = existing ? { lat: existing.lat, lng: existing.lng } : around();
    const pos = useHere && coords ? { lat: coords.latitude, lng: coords.longitude } : base;

    const data: ExpenseInput = {
      title: title.trim(),
      category,
      amount: n,
      date: formatDate(when),
      note: note.trim(),
      tags,
      place: place.trim() || 'Không ghi nơi chi',
      ...pos,
    };

    if (existing) {
      updateExpense(existing.id, data);
      toast.show(`Đã cập nhật: ${data.title}`);
    } else {
      addExpense(data);
      // Cảnh báo nếu khoản mới làm tháng đó vượt ngân sách
      const month = monthOf(data.date);
      const over = budget > 0 && spentInMonth(expenses, month) + data.amount > budget;
      toast.show(
        over ? `Đã thêm. Tháng ${month} đã vượt ngân sách!` : `Đã thêm: ${data.title}`
      );
    }
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <Stack.Screen options={{ title: editing ? 'Sửa khoản chi' : 'Thêm khoản chi' }} />
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{editing ? 'Sửa khoản chi' : 'Thêm khoản chi'}</Text>

        <Field label="Tên khoản chi" error={shown.title}>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Ví dụ: Ăn trưa với nhóm"
          />
        </Field>

        <Field label="Số tiền (đ)" error={shown.amount}>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={(t) => setAmount(t.replace(/\D/g, ''))}
            placeholder="120000"
            keyboardType="number-pad"
            maxLength={10}
          />
          {n > 0 && <Text style={styles.hint}>= {n.toLocaleString('vi-VN')} đ</Text>}
        </Field>

        <Field label="Danh mục">
          <View style={styles.row}>
            {CATEGORIES.map((c) => (
              <Chip key={c} label={c} active={category === c} onPress={() => setCategory(c)} />
            ))}
          </View>
        </Field>

        <Field label="Ngày chi">
          <DateTimeField value={when} onChange={setWhen} dateOnly />
        </Field>

        <Field label="Nơi chi">
          <TextInput
            style={styles.input}
            value={place}
            onChangeText={setPlace}
            placeholder="Ví dụ: Quán cơm Góc Phố"
          />
        </Field>

        <Field label="Nhãn">
          <View style={styles.row}>
            {TAGS.map((t) => (
              <Chip key={t} label={t} active={tags.includes(t)} onPress={() => toggleTag(t)} />
            ))}
          </View>
        </Field>

        <Field label="Ghi chú">
          <TextInput
            style={[styles.input, { height: 90, textAlignVertical: 'top' }]}
            value={note}
            onChangeText={setNote}
            placeholder="Ví dụ: chia đều 4 người"
            multiline
          />
        </Field>

        <View style={styles.switchRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Dùng vị trí hiện tại của tôi</Text>
            <Text style={styles.hint}>
              {editing
                ? 'Tắt thì giữ vị trí cũ trên bản đồ.'
                : 'Tắt thì ghim được đặt ngẫu nhiên quanh Cao Lãnh.'}
            </Text>
          </View>
          <Switch value={useHere} onValueChange={setUseHere} />
        </View>

        <Pressable style={styles.btn} onPress={onSubmit}>
          <Text style={styles.btnText}>{editing ? 'Lưu thay đổi' : 'Thêm khoản chi'}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  form: { padding: space.lg, gap: space.md, paddingBottom: space.lg * 2 },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  label: { fontWeight: '600', color: colors.ink },
  input: {
    padding: 12,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    fontSize: 16,
    color: colors.ink,
  },
  hint: { color: colors.mute, fontSize: 13 },
  error: { color: '#ff375f' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  btn: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.brand, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});