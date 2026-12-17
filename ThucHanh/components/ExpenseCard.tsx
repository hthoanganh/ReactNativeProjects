import { useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categoryColor, colors, radius, shadow, space } from '../theme';
import type { ExpenseWithDistance } from '../types';

interface ExpenseCardProps {
  expense: ExpenseWithDistance;
  done: boolean;
  onToggleDone: () => void;
  onPress: () => void;
  onLongPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

// Web không có bộ chạy animation gốc, nên chỉ bật trên điện thoại
const native = Platform.OS !== 'web';

export default function ExpenseCard({
  expense,
  done,
  onToggleDone,
  onPress,
  onLongPress,
  style,
}: ExpenseCardProps) {
  const pressAnim = useRef(new Animated.Value(0)).current;

  function animateTo(toValue: number) {
    Animated.spring(pressAnim, {
      toValue,
      useNativeDriver: native,
      speed: 50,
      bounciness: 4,
    }).start();
  }

  const scale = pressAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 0.97] });
  const opacity = pressAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 0.82] });

  return (
    <Animated.View style={[styles.card, style, { transform: [{ scale }], opacity }]}>
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={() => animateTo(1)}
        onPressOut={() => animateTo(0)}
        style={styles.details}
        accessibilityRole="button"
        accessibilityLabel={`Xem chi tiết khoản chi: ${expense.title}`}
      >
        <View style={[styles.avatar, { backgroundColor: categoryColor(expense.category) }]}>
          <Text style={styles.avatarText}>{expense.title[0]}</Text>
        </View>

        <View style={styles.info}>
          <Text style={[styles.title, done && styles.titleDone]} numberOfLines={1}>
            {expense.title}
          </Text>
          <Text style={styles.category} numberOfLines={1}>
            {expense.category}
            {expense.km != null ? ` · ${expense.km.toFixed(1)} km` : ''}
          </Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{expense.amount.toLocaleString('vi-VN')} đ</Text>
          </View>
        </View>
      </Pressable>

      <Pressable
        onPress={onToggleDone}
        hitSlop={12}
        style={[styles.check, done && styles.checkDone]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={done ? 'Đã đánh dấu đã trả' : 'Đánh dấu đã trả'}
      >
        {done && <Ionicons name="checkmark" size={22} color="#fff" />}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    ...shadow,
  },
  details: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: radius.box,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '700' },
  info: { flex: 1, gap: 2 },
  title: { fontSize: 18, fontWeight: '600', color: colors.ink },
  titleDone: { textDecorationLine: 'line-through', color: colors.mute },
  category: { color: colors.mute },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.box,
    backgroundColor: '#fff4e0',
  },
  badgeText: { color: colors.amount, fontWeight: '600', fontSize: 13 },
  check: {
    width: 36,
    height: 36,
    borderRadius: radius.box,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#c7c7cc',
    backgroundColor: '#fff',
  },
  checkDone: { backgroundColor: colors.ok, borderColor: colors.ok },
});