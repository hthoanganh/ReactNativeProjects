import { useEffect, useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, radius, space } from '../theme';

interface BudgetModalProps {
  visible: boolean;
  current: number;
  onSave: (value: number) => void;
  onCancel: () => void;
}

// Android làm mờ chưa ổn định nên dùng nền đặc hơn; web và iOS dùng kính mờ thật
const glass = Platform.OS !== 'android';

// Hộp nhập ngân sách tháng: để trống hoặc 0 để xóa ngân sách
export default function BudgetModal({ visible, current, onSave, onCancel }: BudgetModalProps) {
  const [text, setText] = useState('');

  // Mỗi lần mở hộp thì điền sẵn số hiện tại
  useEffect(() => {
    if (visible) setText(current > 0 ? String(current) : '');
  }, [visible, current]);

  const n = Number(text);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable onPress={() => {}} style={styles.boxWrap}>
          <BlurView intensity={70} tint="light" style={styles.box}>
            <Text style={styles.title}>Ngân sách tháng</Text>
            <Text style={styles.message}>Nhập số tiền tối đa bạn muốn chi trong một tháng.</Text>

            <TextInput
              style={styles.input}
              value={text}
              onChangeText={(t) => setText(t.replace(/\D/g, ''))}
              placeholder="5000000"
              placeholderTextColor={colors.mute}
              keyboardType="number-pad"
              maxLength={10}
              autoFocus
            />
            {n > 0 && <Text style={styles.hint}>= {n.toLocaleString('vi-VN')} đ</Text>}

            <View style={styles.row}>
              <Pressable style={[styles.btn, styles.cancel]} onPress={onCancel}>
                <Text style={styles.cancelText}>Hủy</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.save]} onPress={() => onSave(n > 0 ? n : 0)}>
                <Text style={styles.saveText}>{n > 0 ? 'Lưu' : 'Xóa ngân sách'}</Text>
              </Pressable>
            </View>
          </BlurView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.lg,
    backgroundColor: 'rgba(15,23,42,0.28)',
  },
  boxWrap: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 28,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 12,
  },
  box: {
    padding: space.lg,
    gap: space.sm,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.9)',
    backgroundColor: glass ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.97)',
  },
  title: { fontSize: 20, fontWeight: '800', color: colors.ink },
  message: { fontSize: 15, color: colors.mute, lineHeight: 22 },
  input: {
    padding: 12,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: '#fff',
    fontSize: 18,
    color: colors.ink,
  },
  hint: { color: colors.mute, fontSize: 13 },
  row: { flexDirection: 'row', gap: space.sm, marginTop: space.md },
  btn: { flex: 1, paddingVertical: 14, borderRadius: 18, alignItems: 'center' },
  cancel: { backgroundColor: 'rgba(255,255,255,0.7)', borderWidth: 1, borderColor: 'rgba(0,0,0,0.08)' },
  save: { backgroundColor: colors.brand },
  cancelText: { fontWeight: '700', color: colors.ink },
  saveText: { fontWeight: '700', color: '#fff' },
});