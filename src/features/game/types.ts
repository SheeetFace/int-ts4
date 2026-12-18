export type MoveId = string;

export type Move = {
  id: MoveId;
  title: string;
  emoji: string;
};

export type RoundResult = 'win' | 'lose' | 'draw';