import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, space } from '../theme';

interface ActionSheetAction {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}

interface ActionSheetProps {
  visible: boolean;
  title?: string;
  actions: ActionSheetAction[];
  onClose: () => void;
}

// Bottom sheet with a list of actions: [{ label, onPress, destructive? }]
export default function ActionSheet({ visible, title, actions, onClose }: ActionSheetProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) + 16 }]}
          onPress={() => {}}
        >
          <View style={styles.handle} />
          {!!title && <Text style={styles.title}>{title}</Text>}
          {actions.map((a) => (
            <Pressable
              key={a.label}
              style={styles.action}
              onPress={() => {
                onClose();
                a.onPress();
              }}
            >
              <Text style={[styles.actionText, a.destructive && { color: '#ff375f' }]}>{a.label}</Text>
            </Pressable>
          ))}
          <Pressable style={[styles.action, styles.close]} onPress={onClose}>
            <Text style={styles.actionText}>Đóng</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: {
    padding: space.lg,
    gap: space.sm,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.bg,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#d1d1d6',
    marginBottom: space.sm,
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: space.sm },
  action: {
    padding: 14,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    alignItems: 'center',
  },
  close: { marginTop: space.sm, backgroundColor: '#e8e8ed' },
  actionText: { fontSize: 16, fontWeight: '600', color: colors.ink },
});