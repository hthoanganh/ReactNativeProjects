import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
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
      <Pressable style={styles.backdrop} onPress={onCancel}>
        {/* Pressable rỗng ngăn cú chạm lọt xuống nền làm đóng hộp thoại */}
        <Pressable onPress={() => {}} style={styles.box}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.row}>
            <Pressable
              style={({ pressed }: { pressed: boolean }) => [
                styles.btn,
                styles.cancel,
                pressed && styles.pressed,
              ]}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>Hủy</Text>
            </Pressable>

            <Pressable
              style={({ pressed }: { pressed: boolean }) => [
                styles.btn,
                destructive ? styles.danger : styles.confirm,
                pressed && styles.pressed,
              ]}
              onPress={onConfirm}
            >
              <Text style={styles.confirmText}>{confirmLabel}</Text>
            </Pressable>
          </View>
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
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
  },
  box: {
    width: '100%',
    maxWidth: 340,
    padding: 20,
    gap: 8,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
  },
  message: {
    fontSize: 14,
    color: colors.mute,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancel: {
    backgroundColor: '#f5f5f7',
  },
  confirm: {
    backgroundColor: colors.brand,
  },
  danger: {
    backgroundColor: '#ff375f',
  },
  pressed: {
    opacity: 0.8,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  confirmText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },
});