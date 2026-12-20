import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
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