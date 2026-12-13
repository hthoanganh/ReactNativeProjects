import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, space } from '../theme';

interface ToastContextValue {
  show: (text: string) => void;
}

// A message that slides in from the top, then hides itself
const ToastContext = createContext<ToastContextValue | null>(null);
const native = Platform.OS !== 'web';
const glass = Platform.OS !== 'android';

export function ToastProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState<string | null>(null);
  const y = useRef(new Animated.Value(-160)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback(
    (text: string) => {
      clearTimeout(timer.current);
      setMessage(text);
      Animated.spring(y, { toValue: 0, useNativeDriver: native }).start();
      timer.current = setTimeout(() => {
        Animated.timing(y, { toValue: -160, duration: 250, useNativeDriver: native }).start(() =>
          setMessage(null)
        );
      }, 2200);
    },
    [y]
  );

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {message && (
        <Animated.View
          style={[styles.wrap, { top: insets.top + 12, transform: [{ translateY: y }] }]}
          pointerEvents="none"
        >
          <BlurView intensity={70} tint="light" style={styles.toast}>
            <View style={styles.dot} />
            <Text style={styles.text}>{message}</Text>
          </BlurView>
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
    left: space.lg,
    right: space.lg,
    zIndex: 100,
    elevation: 10,
    borderRadius: 22,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: space.md,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.9)',
    backgroundColor: glass ? 'rgba(255,255,255,0.62)' : 'rgba(255,255,255,0.96)',
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.ok },
  text: { color: colors.ink, fontWeight: '700' },
});