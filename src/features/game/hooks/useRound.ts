import { useState, useEffect } from 'react';
import { pickComputerMove } from '../logic';
import { getRoundResult } from '../../../core/rules';
import { useMoves } from '../../../state/MovesContext';
import { makeSecretKey, signMoveTitle } from '../../../core/proof';
import type { Move, MoveId, RoundResult } from '../types';

type Proof = { move: Move; hash: string; secret: string };

type Round = {
  moves: Move[];
  playerMove: Move | null;
  computerMove: Move | undefined;
  result: RoundResult | null;
  proof: Proof | null;
  pick: (id: MoveId) => void;
  reset: () => void;
};

export function useRound(): Round {
  const { moves } = useMoves();
  const [playerMove, setPlayerMove] = useState<Move | null>(null);
  const [proof, setProof] = useState<Proof | null>(null);

  useEffect(() => {
    if (moves.length > 0) newRound();
  }, [moves]);

  function newRound() {
    setPlayerMove(null);
    setProof(null);
    const move = pickComputerMove(moves);
    const secret = makeSecretKey();
    signMoveTitle(secret, move.title).then((hash) => setProof({ move, hash, secret }));
  }

  function pick(id: MoveId) {
    if (!proof || playerMove) return;
    setPlayerMove(moves.find((m) => m.id === id) ?? null);
  }

  const computerMove = proof?.move;
  const result = playerMove && proof ? getRoundResult(moves, playerMove.id, proof.move.id) : null;

  return { moves, playerMove, computerMove, result, pick, proof, reset: newRound };
}