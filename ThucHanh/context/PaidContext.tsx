import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface PaidContextValue {
  ids: string[];
  toggle: (id: string) => void;
  clear: () => void;
  isPaid: (id: string) => boolean;
}

// Shared state: any screen can read and change the paid list
const PaidContext = createContext<PaidContextValue | null>(null);

export function PaidProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  function toggle(id: string) {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const value = {
    ids,
    toggle,
    clear: () => setIds([]),
    isPaid: (id: string) => ids.includes(id),
  };
  return <PaidContext.Provider value={value}>{children}</PaidContext.Provider>;
}

export function usePaid() {
  const value = useContext(PaidContext);
  if (!value) throw new Error('usePaid must be used inside <PaidProvider>');
  return value;
}