import { Stack } from 'expo-router';
import { PaidProvider } from '../context/PaidContext';

export default function RootLayout() {
  return (
    <PaidProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="expense/[id]" options={{ title: 'Chi tiết' }} />
      </Stack>
    </PaidProvider>
  );
}