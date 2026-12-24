import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import ConfirmModal from './ConfirmModal';
import { resetExpenses } from '../data/expensesStore';
import { usePaid } from '../context/PaidContext';
import { useToast } from '../context/ToastContext';
import { colors, radius, space } from '../theme';

// Nút đưa dữ liệu về bộ mẫu (có hỏi xác nhận)
export default function ResetDataButton() {
  const { clear } = usePaid();
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);

  function onReset() {
    setConfirming(false);
    resetExpenses();
    clear();
    toast.show('Đã khôi phục dữ liệu mẫu');
  }

  return (
    <>
      <Pressable style={styles.btn} onPress={() => setConfirming(true)}>
        <Text style={styles.text}>Khôi phục dữ liệu mẫu</Text>
      </Pressable>
      <Text style={styles.hint}>
        Thay toàn bộ khoản chi bằng bộ dữ liệu mẫu và bỏ đánh dấu đã trả. Lịch hẹn và ngân sách không bị xóa.
      </Text>

      <ConfirmModal
        visible={confirming}
        title="Khôi phục dữ liệu mẫu?"
        message="Các khoản chi bạn đã thêm hoặc sửa sẽ bị thay bằng dữ liệu mẫu."
        confirmLabel="Khôi phục"
        destructive
        onConfirm={onReset}
        onCancel={() => setConfirming(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  btn: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: '#ffe8ec',
    alignItems: 'center',
  },
  text: { color: '#ff375f', fontWeight: '600', fontSize: 16 },
  hint: { color: colors.mute, fontSize: 13 },
});