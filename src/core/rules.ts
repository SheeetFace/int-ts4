import type { Move, RoundResult } from "../features/game/types";

export function getRoundResult(moves: Move[], playerId: string, computerId: string): RoundResult {
  const n = moves.length;
  const player = moves.findIndex((m) => m.id === playerId);
  const computer = moves.findIndex((m) => m.id === computerId);

  const res = (computer - player + n) % n;
  if (res === 0) return 'draw';
  return res <= (n - 1) / 2 ? 'win' : 'lose';
}

export function getBeatenMoves(moves: Move[], id: string): Move[] {
  const i = moves.findIndex((m) => m.id === id);
  return i < 0 ? [] : moves.concat(moves).slice(i + 1, i + (moves.length + 1) / 2);
}