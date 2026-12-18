import { useCallback, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, space } from '../theme';

// Android làm mờ chưa ổn định nên dùng nền đặc hơn; web và iOS dùng kính mờ thật
const glass = Platform.OS !== 'android';

// Lề trái của chữ, khớp với tiêu đề lớn (lề danh sách + 4)
const LEFT = space.md + 4;

// Theo dõi vị trí cuộn: gắn onScroll vào ScrollView / FlatList
export function useScrollY() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollY.setValue(e.nativeEvent.contentOffset.y);
    },
    [scrollY]
  );
  return { scrollY, onScroll };
}

// Tiêu đề lớn nằm trong nội dung nên trôi lên khi vuốt
export function LargeTitle({ title }: { title: string }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top + 72, paddingBottom: 4, paddingHorizontal: 4 }}>
      <Text style={styles.large}>{title}</Text>
    </View>
  );
}

// Thanh phía trên cố định: trong suốt lúc đầu, hiện dần khi tiêu đề lớn trôi lên.
// Tiêu đề nhỏ căn trái, trượt nhẹ vào vị trí giống app của Google.
export function GlassTopBar({ title, scrollY }: { title: string; scrollY: Animated.Value }) {
  const insets = useSafeAreaInsets();

  const opacity = scrollY.interpolate({
    inputRange: [30, 80],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const titleShift = scrollY.interpolate({
    inputRange: [30, 80],
    outputRange: [10, 0],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.bar, { height: insets.top + 56, opacity }]}
    >
      {glass && <BlurView intensity={100} tint="light" style={StyleSheet.absoluteFill} />}
      {/* Nền đủ đục để chữ của thẻ phía sau không lọt qua đè lên tiêu đề */}
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: glass ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.92)' },
        ]}
      />
      <Animated.Text style={[styles.small, { transform: [{ translateY: titleShift }] }]}>
        {title}
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  large: { fontSize: 32, fontWeight: '800', color: colors.ink },
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    paddingLeft: LEFT,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  small: { fontSize: 20, fontWeight: '700', color: colors.ink },
});