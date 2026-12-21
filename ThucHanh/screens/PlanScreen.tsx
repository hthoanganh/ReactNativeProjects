import { useState } from 'react';
import type { ReactNode } from 'react';
import { schedulePlanReminder } from '../utils/reminders';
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
import { router, useLocalSearchParams } from 'expo-router';
import ConfirmModal from '../components/ConfirmModal';
import DateTimeField from '../components/DateTimeField';
import { EXPENSES } from '../data/expenses';
import { usePlans } from '../context/PlansContext';
import { useToast } from '../context/ToastContext';
import { validatePlan } from '../utils/validate';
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

export default function PlanScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const expense = EXPENSES.find((e) => e.id === id);
  const { add } = usePlans();
  const toast = useToast();

  const [payee, setPayee] = useState('');
  const [phone, setPhone] = useState('');
  const [people, setPeople] = useState('2');
  const [when, setWhen] = useState(new Date(Date.now() + 60 * 60 * 1000));
  const [note, setNote] = useState('');
  const [remind, setRemind] = useState(true);
  const [submitted, setSubmitted] = useState(false); // show errors only after the first try
  const [confirming, setConfirming] = useState(false); // confirm dialog is open

  if (!expense) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Không tìm thấy khoản chi này.</Text>
      </View>
    );
  }

  const errors = validatePlan({ payee, phone, people, when });
  const shown = submitted ? errors : {};
  const n = Number(people);
  const perPerson = !errors.people ? Math.round(expense.amount / n) : null;

  // Step 1: validate, then ask the user to confirm
  function onSubmit() {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    setConfirming(true);
  }

  // Step 2: the user confirmed, so save, set the reminder, tell them, and leave
  async function onConfirm() {
    if (!expense) return;
    setConfirming(false);

    const result = remind ? await schedulePlanReminder(expense.title, when) : null;

    add({
      id: String(Date.now()),
      expense,
      payee: payee.trim(),
      phone,
      people: n,
      when: when.toISOString(),
      note,
      remind,
      notificationId: result?.id,
    });

    let msg = `Đã đặt lịch trả: ${expense.title}`;
    if (result) {
      msg += result.id ? ' · sẽ nhắc trước 30 phút' : ` · không nhắc được (${result.reason})`;
    }
    toast.show(msg);
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Đặt lịch trả: {expense.title}</Text>
        <Text style={styles.sub}>{expense.amount.toLocaleString('vi-VN')} đ · {expense.category}</Text>

        <Field label="Người nhận tiền" error={shown.payee}>
          <TextInput style={styles.input} value={payee} onChangeText={setPayee} placeholder="Nguyễn Văn A" />
        </Field>

        <Field label="Số điện thoại" error={shown.phone}>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="09xxxxxxxx"
            keyboardType="phone-pad"
            maxLength={10}
          />
        </Field>

        <Field label="Số người chia (1 đến 6)" error={shown.people}>
          <TextInput
            style={styles.input}
            value={people}
            onChangeText={setPeople}
            placeholder="2"
            keyboardType="number-pad"
            maxLength={2}
          />
          {perPerson != null && (
            <Text style={styles.hint}>Mỗi người: {perPerson.toLocaleString('vi-VN')} đ</Text>
          )}
        </Field>

        <Field label="Ngày giờ trả" error={shown.when}>
          <DateTimeField value={when} onChange={setWhen} />
        </Field>

        <Field label="Ghi chú">
          <TextInput
            style={[styles.input, { height: 90, textAlignVertical: 'top' }]}
            value={note}
            onChangeText={setNote}
            placeholder="Ví dụ: chuyển khoản, lấy hoá đơn"
            multiline
          />
        </Field>

        <View style={styles.switchRow}>
          <Text style={styles.label}>Nhắc lịch trước 30 phút</Text>
          <Switch value={remind} onValueChange={setRemind} />
        </View>

        <Pressable style={styles.btn} onPress={onSubmit}>
          <Text style={styles.btnText}>Đặt lịch trả</Text>
        </Pressable>
      </ScrollView>

      <ConfirmModal
        visible={confirming}
        title="Xác nhận đặt lịch trả?"
        message={`${expense.title}\n${when.toLocaleString('vi-VN')} · chia ${n || 0} người`}
        confirmLabel="Đặt lịch"
        onConfirm={onConfirm}
        onCancel={() => setConfirming(false)}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  form: { padding: space.lg, gap: space.md, paddingBottom: space.lg * 2 },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  sub: { color: colors.amount, fontWeight: '600', marginTop: -8 },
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
  hint: { color: colors.mute },
  error: { color: '#ff375f' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btn: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.brand, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});