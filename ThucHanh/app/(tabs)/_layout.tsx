import type { ComponentProps } from 'react';
import { Platform, StyleSheet } from 'react-native';
import type { ColorValue } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppHeader from '../../components/AppHeader';
import { colors } from '../../theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

// Icon đặc khi đang chọn, icon viền khi không chọn
const tabIcon =
  (filled: IconName, outline: IconName) =>
  ({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) => (
    <Ionicons name={focused ? filled : outline} size={size + 3} color={color as string} />
  );

// Chỉ Android cần chọn kiểu làm mờ riêng; các nền tảng khác bỏ qua
const androidBlur =
  Platform.OS === 'android' ? ({ experimentalBlurMethod: 'dimezisBlurView' } as object) : {};

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  // Khoảng cách từ viên thuốc tới đáy màn hình (tối thiểu 18 để không bị cắt ở giả lập)
  const gap = Math.max(insets.bottom, 14) + 4;
  // Web và iOS làm mờ tốt nên nền trong hơn; Android nền đặc hơn để chữ phía sau không lộ rõ
  const alpha = Platform.OS === 'android' ? 0.72 : 0.5;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.mute,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIconStyle: { marginTop: 2 },
        // Viên thuốc kính nổi phía trên nội dung
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: gap,
          height: 78,
          paddingTop: 0,
          paddingBottom: 0,
          borderRadius: 39,
          borderWidth: 1,
          borderTopWidth: 1,
          borderColor: 'rgba(255,255,255,0.8)',
          backgroundColor: `rgba(255,255,255,${alpha})`,
          overflow: 'hidden',
          elevation: 0,
        },
        // "Giọt kính" làm nền cho tab đang chọn
        tabBarItemStyle: { borderRadius: 30, marginVertical: 8, marginHorizontal: 4 },
        tabBarActiveBackgroundColor: 'rgba(10,132,255,0.14)',
        tabBarBackground: () => (
          <BlurView intensity={70} tint="light" style={StyleSheet.absoluteFill} {...androidBlur} />
        ),
        header: ({ options }) => <AppHeader title={String(options.title ?? '')} />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Khoản chi', tabBarIcon: tabIcon('receipt', 'receipt-outline') }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Bản đồ',
          headerShown: false, // tab Bản đồ không có tiêu đề
          tabBarIcon: tabIcon('location', 'location-outline'),
        }}
      />
      <Tabs.Screen
        name="paid"
        options={{ title: 'Đã trả', tabBarIcon: tabIcon('checkmark-circle', 'checkmark-circle-outline') }}
      />
      <Tabs.Screen
        name="stats"
        options={{ title: 'Thống kê', tabBarIcon: tabIcon('stats-chart', 'stats-chart-outline') }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Tôi', tabBarIcon: tabIcon('person', 'person-outline') }}
      />
    </Tabs>
  );
}