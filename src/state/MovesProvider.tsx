import { useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_MOVES } from '../features/game/constants';
import { MovesContext } from './MovesContext';
import type { Move } from '../features/game/types';

export function MovesProvider({ children }: { children: ReactNode }) {
  const [moves, setMoves] = useState<Move[]>(DEFAULT_MOVES);
  const value = useMemo(() => ({ moves, applyMoves: setMoves }), [moves]);
  return <MovesContext.Provider value={value}>{children}</MovesContext.Provider>;
}