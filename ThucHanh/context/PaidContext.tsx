import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import usePersistentState from '../hooks/usePersistentState';

interface PaidContextValue {
  ids: string[];
  loaded: boolean;
  toggle: (id: string) => void;
  clear: () => void;
  isPaid: (id: string) => boolean;
}

// Shared state: any screen can read and change the paid list (được lưu vào máy)
const PaidContext = createContext<PaidContextValue | null>(null);

export function PaidProvider({ children }: { children: ReactNode }) {
  const [ids, setIds, loaded] = usePersistentState<string[]>('chitieugon:paid', []);

  function toggle(id: string) {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const value: PaidContextValue = {
    ids,
    loaded,
    toggle,
    clear: () => setIds([]),
    isPaid: (id) => ids.includes(id),
  };
  return <PaidContext.Provider value={value}>{children}</PaidContext.Provider>;
}

export function usePaid() {
  const value = useContext(PaidContext);
  if (!value) throw new Error('usePaid must be used inside <PaidProvider>');
  return value;
}