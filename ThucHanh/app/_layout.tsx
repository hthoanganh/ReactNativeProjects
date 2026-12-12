import { Stack } from 'expo-router';
import { PaidProvider } from '../context/PaidContext';
import { PlansProvider } from '../context/PlansContext';

export default function RootLayout() {
  return (
    <PaidProvider>
      <PlansProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="expense/[id]" options={{ title: 'Chi tiết' }} />
          <Stack.Screen name="plan/[id]" options={{ title: 'Đặt lịch trả' }} />
        </Stack>
      </PlansProvider>
    </PaidProvider>
  );
}