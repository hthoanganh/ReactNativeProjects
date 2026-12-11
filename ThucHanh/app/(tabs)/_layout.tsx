import type { ComponentProps } from 'react';
import { Platform } from 'react-native';
import type { ColorValue } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { colors } from '../../theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

// Icon đặc khi đang chọn, icon viền khi không chọn
const tabIcon =
  (filled: IconName, outline: IconName) =>
  ({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) => (
    <Ionicons name={focused ? filled : outline} size={size} color={color as string} />
  );

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.mute,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopWidth: 1,
          borderTopColor: colors.line,
...(Platform.OS === 'web' ? { height: 88, paddingTop: 8, paddingBottom: 14 } : null),
        },
headerStyle: {
  backgroundColor: colors.bg,
  ...(Platform.OS === 'web' ? { height: 96 } : null),
},
// Đẩy chữ tiêu đề xuống sát đáy thanh (chỉ trên web)
headerTitleContainerStyle:
  Platform.OS === 'web'
    ? { justifyContent: 'flex-end', paddingBottom: 0 }
    : undefined,
headerTitleStyle: { fontSize: 26, fontWeight: '800', color: colors.ink },
headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Khoản chi', tabBarIcon: tabIcon('receipt', 'receipt-outline') }}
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