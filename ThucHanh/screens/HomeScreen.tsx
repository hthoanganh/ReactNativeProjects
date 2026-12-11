import { ScrollView } from 'react-native';
import { router } from 'expo-router';
import ExpenseCard from '../components/ExpenseCard';
import { EXPENSES } from '../data/expenses';
import { usePaid } from '../context/PaidContext';
import { colors, space } from '../theme';

export default function HomeScreen() {
  const { isPaid, toggle } = usePaid();

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{
  padding: space.md,
  paddingTop: space.lg * 2,
  paddingBottom: space.lg * 2,
  gap: space.md,
}}
    >
      {EXPENSES.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          done={isPaid(expense.id)}
          onToggleDone={() => toggle(expense.id)}
          onPress={() =>
            router.push({ pathname: '/expense/[id]', params: { id: expense.id } })
          }
        />
      ))}
    </ScrollView>
  );
}