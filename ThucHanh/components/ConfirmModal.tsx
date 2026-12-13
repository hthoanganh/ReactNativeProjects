import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, space } from '../theme';

interface ConfirmModalProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// Android làm mờ chưa ổn định nên dùng nền đặc hơn; web và iOS dùng kính mờ thật
const glass = Platform.OS !== 'android';

// Hộp xác nhận kiểu liquid glass: nền mờ phía sau + hộp kính bo tròn
export default function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel = 'Xác nhận',
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      {/* Chạm ra ngoài để đóng */}
      <Pressable style={styles.backdrop} onPress={onCancel}>
        {glass && (
          <BlurView
            intensity={25}
            tint="light"
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
        )}

        {/* Pressable rỗng nuốt cú chạm để không lọt xuống nền */}
        <Pressable onPress={() => {}} style={styles.boxWrap}>
          <BlurView intensity={70} tint="light" style={styles.box}>
            {/* Vệt sáng mỏng ở mép trên giống phản chiếu của kính */}
            <View style={styles.gloss} pointerEvents="none" />

            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>

            <View style={styles.row}>
              <Pressable style={[styles.btn, styles.cancel]} onPress={onCancel}>
                <Text style={styles.cancelText}>Hủy</Text>
              </Pressable>
              <Pressable
                style={[styles.btn, destructive ? styles.danger : styles.confirm]}
                onPress={onConfirm}
              >
                <Text style={styles.confirmText}>{confirmLabel}</Text>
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
    backgroundColor: glass ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.95)',
  },
  gloss: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1.5,
    backgroundColor: '#fff',
  },
  title: { fontSize: 20, fontWeight: '800', color: colors.ink },
  message: { fontSize: 15, color: colors.mute, lineHeight: 22 },
  row: { flexDirection: 'row', gap: space.sm, marginTop: space.md },
  btn: { flex: 1, paddingVertical: 14, borderRadius: 18, alignItems: 'center' },
  cancel: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  confirm: { backgroundColor: colors.brand },
  danger: { backgroundColor: '#ff375f' },
  cancelText: { fontWeight: '700', color: colors.ink },
  confirmText: { fontWeight: '700', color: '#fff' },
});