import { createContext, useContext } from 'react';
import type { Move } from '../features/game/types';

export type MovesContextValue = {
  moves: Move[];
  applyMoves: (next: Move[]) => void;
};

export const MovesContext = createContext<MovesContextValue | null>(null);

export function useMoves(): MovesContextValue {
  const ctx = useContext(MovesContext);
  if (!ctx) throw new Error('error ctx');
  return ctx;
}