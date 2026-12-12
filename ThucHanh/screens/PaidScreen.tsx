import { ScrollView, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import ExpenseCard from '../components/ExpenseCard';
import { EXPENSES } from '../data/expenses';
import { usePaid } from '../context/PaidContext';
import { colors, layout, space } from '../theme';

export default function PaidScreen() {
  const { isPaid, toggle } = usePaid();
  const paidList = EXPENSES.filter((e) => isPaid(e.id));

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{
        padding: space.md,
        paddingTop: layout.top,
        paddingBottom: layout.bottom,
        gap: space.md,
        flexGrow: 1,
      }}
    >
      {paidList.length === 0 && (
        <Text style={styles.empty}>Chưa có khoản nào. Bấm ô tick ở màn hình Khoản chi nhé.</Text>
      )}
      {paidList.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          done
          onToggleDone={() => toggle(expense.id)}
          onPress={() =>
            router.push({ pathname: '/expense/[id]', params: { id: expense.id } })
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  empty: { textAlign: 'center', color: colors.mute, marginTop: 80, fontSize: 16 },
});