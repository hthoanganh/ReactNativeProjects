import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { PaymentPlan } from '../types';

interface PlansContextValue {
  plans: PaymentPlan[];
  add: (plan: PaymentPlan) => void;
}

const PlansContext = createContext<PlansContextValue | null>(null);

export function PlansProvider({ children }: { children: ReactNode }) {
  const [plans, setPlans] = useState<PaymentPlan[]>([]);

  function add(plan: PaymentPlan) {
    setPlans((prev) => [plan, ...prev]);
  }

  return <PlansContext.Provider value={{ plans, add }}>{children}</PlansContext.Provider>;
}

export function usePlans() {
  const value = useContext(PlansContext);
  if (!value) throw new Error('usePlans must be used inside <PlansProvider>');
  return value;
}