import type { Move } from './types';

export function pickComputerMove(moves: Move[]): Move {
  return moves[Math.floor(Math.random() * moves.length)];
}