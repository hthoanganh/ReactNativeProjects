import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Animated, PanResponder, Platform, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius } from '../theme';

const THRESHOLD = -90; // kéo xa hơn mức này rồi thả thì xóa
const OFFSCREEN = -600;
const native = Platform.OS !== 'web';

interface SwipeRowProps {
  children: ReactNode;
  onDelete: () => void;
  label?: string;
  color?: string;
}

// Bọc một hàng bất kỳ: kéo sang trái để lộ nút, thả quá ngưỡng thì xóa
export default function SwipeRow({
  children,
  onDelete,
  label = 'Xóa',
  color = '#ff375f',
}: SwipeRowProps) {
  const [x] = useState(() => new Animated.Value(0));

  const snapBack = useCallback(
    () => Animated.spring(x, { toValue: 0, useNativeDriver: native }).start(),
    [x]
  );

  const pan = useMemo(
    () =>
    PanResponder.create({
      // Chỉ nhận cú kéo chủ yếu theo chiều ngang, để cuộn dọc vẫn chạy
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderMove: (_, g) => {
        if (g.dx < 0) x.setValue(g.dx);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dx < THRESHOLD) {
          Animated.timing(x, { toValue: OFFSCREEN, duration: 180, useNativeDriver: native }).start(
            onDelete
          );
        } else {
          snapBack();
        }
      },
      onPanResponderTerminate: snapBack,
    }),
    [onDelete, snapBack, x]
  );

  // Nền đỏ chỉ hiện khi đang kéo, để lúc nghỉ không lộ màu ở góc bo
  const bgOpacity = useMemo(
    () =>
      x.interpolate({
        inputRange: [-60, 0],
        outputRange: [1, 0],
        extrapolate: 'clamp',
      }),
    [x]
  );

  return (
    <View>
      <Animated.View style={[styles.bg, { backgroundColor: color, opacity: bgOpacity }]}>
        <View style={styles.bgContent}>
          <Ionicons name="trash-outline" size={20} color="#fff" />
          <Text style={styles.bgText}>{label}</Text>
        </View>
      </Animated.View>

      <Animated.View
        style={[
          { transform: [{ translateX: x }] },
          // Trên web: không bôi đen chữ khi kéo chuột
          Platform.OS === 'web' ? { userSelect: 'none' } : null,
        ]}
        {...pan.panHandlers}
      >
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.card,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 24,
  },
  bgContent: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bgText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});