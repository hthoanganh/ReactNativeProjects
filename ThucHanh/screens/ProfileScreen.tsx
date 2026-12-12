import { StyleSheet, Text, View } from 'react-native';
import { colors, layout, space } from '../theme';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tài khoản</Text>
      <Text style={styles.sub}>Cài đặt cá nhân sẽ hiện ở đây.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: space.lg, paddingTop: layout.top, backgroundColor: colors.bg },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  sub: { marginTop: space.sm, color: colors.mute },
});