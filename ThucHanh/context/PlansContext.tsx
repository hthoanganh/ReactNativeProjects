import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import usePersistentState from '../hooks/usePersistentState';
import type { PaymentPlan } from '../types';

interface PlansContextValue {
  plans: PaymentPlan[];
  loaded: boolean;
  add: (plan: PaymentPlan) => void;
  remove: (id: string) => void;
}

const PlansContext = createContext<PlansContextValue | null>(null);

export function PlansProvider({ children }: { children: ReactNode }) {
  const [plans, setPlans, loaded] = usePersistentState<PaymentPlan[]>('chitieugon:plans', []);

  function add(plan: PaymentPlan) {
    setPlans((prev) => [plan, ...prev]);
  }

  function remove(id: string) {
    setPlans((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <PlansContext.Provider value={{ plans, loaded, add, remove }}>{children}</PlansContext.Provider>
  );
}

export function usePlans() {
  const value = useContext(PlansContext);
  if (!value) throw new Error('usePlans must be used inside <PlansProvider>');
  return value;
}