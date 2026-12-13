import { Stack } from 'expo-router';
import { PaidProvider } from '../context/PaidContext';
import { PlansProvider } from '../context/PlansContext';
import { ToastProvider } from '../context/ToastContext';

export default function RootLayout() {
  return (
    <PaidProvider>
      <PlansProvider>
        <ToastProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="expense/[id]" options={{ title: 'Chi tiết' }} />
            <Stack.Screen name="plan/[id]" options={{ title: 'Đặt lịch trả' }} />
          </Stack>
        </ToastProvider>
      </PlansProvider>
    </PaidProvider>
  );
}