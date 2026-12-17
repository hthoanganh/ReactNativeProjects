import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, space } from '../theme';

interface ToastContextValue {
  show: (text: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);
const native = Platform.OS !== 'web';

export function ToastProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState<string | null>(null);
  const y = useRef(new Animated.Value(-140)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback(
    (text: string) => {
      clearTimeout(timer.current);
      setMessage(text);
      Animated.spring(y, {
        toValue: 0,
        useNativeDriver: native,
        speed: 18,
        bounciness: 5,
      }).start();
      timer.current = setTimeout(() => {
        Animated.timing(y, {
          toValue: -140,
          duration: 220,
          useNativeDriver: native,
        }).start(() => setMessage(null));
      }, 2200);
    },
    [y]
  );

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {message && (
        <Animated.View
          style={[styles.wrap, { top: insets.top + 10, transform: [{ translateY: y }] }]}
          pointerEvents="none"
        >
          <View style={styles.toast}>
            <Ionicons name="checkmark-circle" size={18} color={colors.ok} />
            <Text style={styles.text} numberOfLines={2}>
              {message}
            </Text>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) throw new Error('useToast must be used inside <ToastProvider>');
  return value;
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: space.md,
    right: space.md,
    alignItems: 'center', // Giúp khung thông báo tự ôm gọn theo độ dài chữ
    zIndex: 100,
    elevation: 10,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14, // Bo góc vừa phải, hiện đại hơn
    backgroundColor: '#1d1d1f', // Nền tối nổi bật trên nền trắng của app
    maxWidth: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
  text: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});