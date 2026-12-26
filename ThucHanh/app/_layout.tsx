import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Stack, router } from 'expo-router';
import { useExpensesLoaded } from '../data/expensesStore';
import { BudgetProvider, useBudget } from '../context/BudgetContext';
import { PaidProvider, usePaid } from '../context/PaidContext';
import { PlansProvider, usePlans } from '../context/PlansContext';
import { ToastProvider } from '../context/ToastContext';
import { colors } from '../theme';

// Chờ đọc xong dữ liệu đã lưu rồi mới hiện app
function Gate() {
  const expensesLoaded = useExpensesLoaded();
  const paidLoaded = usePaid().loaded;
  const plansLoaded = usePlans().loaded;
  const budgetLoaded = useBudget().loaded;

  useEffect(() => {
    // Chỉ lắng nghe khi dữ liệu đã nạp xong để router.push không bị lỗi
    if (!(expensesLoaded && paidLoaded && plansLoaded && budgetLoaded)) return;

    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      const screen = response.notification.request.content.data?.screen;
      if (screen === 'profile') {
        router.push('/(tabs)/profile');
      }
    });

    return () => sub.remove();
  }, [expensesLoaded, paidLoaded, plansLoaded, budgetLoaded]);

  if (!(expensesLoaded && paidLoaded && plansLoaded && budgetLoaded)) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="expense/[id]" options={{ title: 'Chi tiết' }} />
      <Stack.Screen name="plan/[id]" options={{ title: 'Đặt lịch trả' }} />
      <Stack.Screen name="form" options={{ title: 'Khoản chi' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <PaidProvider>
      <PlansProvider>
        <BudgetProvider>
          <ToastProvider>
            <Gate />
          </ToastProvider>
        </BudgetProvider>
      </PlansProvider>
    </PaidProvider>
  );
}