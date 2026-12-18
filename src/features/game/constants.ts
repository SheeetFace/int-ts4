import type { Move, RoundResult } from './types';

export const DEFAULT_MOVES: Move[] = [
  { id: 'rock', title: 'Rock', emoji: '✊' },
  { id: 'paper', title: 'Paper', emoji: '✋' },
  { id: 'scissors', title: 'Scissors', emoji: '✌️' },
];

export const RESULT_TITLE: Record<RoundResult, string> = {
  win: 'You win!',
  lose: 'You lose!',
  draw: "Draw!",
};