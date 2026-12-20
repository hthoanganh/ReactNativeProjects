import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import usePersistentState from '../hooks/usePersistentState';

interface BudgetContextValue {
  budget: number; // 0 = chưa đặt
  loaded: boolean;
  setBudget: (value: number) => void;
}

const BudgetContext = createContext<BudgetContextValue | null>(null);

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [budget, setBudget, loaded] = usePersistentState<number>('chitieugon:budget', 0);
  return (
    <BudgetContext.Provider value={{ budget, loaded, setBudget }}>{children}</BudgetContext.Provider>
  );
}

export function useBudget() {
  const value = useContext(BudgetContext);
  if (!value) throw new Error('useBudget must be used inside <BudgetProvider>');
  return value;
}