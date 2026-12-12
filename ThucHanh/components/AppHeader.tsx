import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, space } from '../theme';

// Tiêu đề tự viết: chữ nằm thấp hơn, giống nhau trên web và Android
export default function AppHeader({ title }: { title: string }) {
  const insets = useSafeAreaInsets();

  return (
    // 72 = khoảng đẩy chữ xuống dưới thanh trạng thái, tăng/giảm số này để chỉnh
    <View style={[styles.wrap, { paddingTop: insets.top + 80 }]}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: space.md + 4,
    paddingBottom: space.sm,
    backgroundColor: colors.bg,
  },
  title: { fontSize: 30, fontWeight: '800', color: colors.ink },
});