import { useState, useEffect } from 'react';
import { COUNT_STEP, MIN_MOVES } from '../../../core/constants';
import { pickMoveEmoji } from '../../../core/emoji';
import { generateMoveTitle } from '../../../core/names';
import { DEFAULT_MOVES } from '../constants';
import { useMoves } from '../../../state/MovesContext';
import { arrayMove } from '@dnd-kit/sortable';
import type { Move } from '../types';

const INITIAL: Move[] = DEFAULT_MOVES.map((m) => ({ ...m }));

export function useMovesDraft(opened: boolean) {
  const { moves, applyMoves } = useMoves();
  const [draft, setDraft] = useState<Move[]>(moves);

  useEffect(() => {
    if (opened) setDraft(moves);
  }, [opened, moves]);

  const titles = draft.map((m) => m.title.trim().toLowerCase());
  const isValid = titles.every((t) => t.length > 0) && new Set(titles).size === titles.length;

  function addMoves() {
    setDraft((prev) => {
      const next = [...prev];
      for (let i = 0; i < COUNT_STEP; i++) {
        next.push({
          id: String(Date.now() +i),
          title: generateMoveTitle(next.map((m) => m.title)),
          emoji: pickMoveEmoji(next.map((m) => m.emoji)),
        });
      }
      return next;
    });
  }
  console.log(draft)
  function removeMoves() {
    setDraft((prev) => (prev.length <= MIN_MOVES ? prev : prev.slice(0, prev.length - COUNT_STEP)));
  }

  function reorder(activeId: string, overId: string) {
    setDraft((prev) => {
      const from = prev.findIndex((m) => m.id === activeId);
      const to = prev.findIndex((m) => m.id === overId);
      if (from === -1 || to === -1 || from === to) return prev;
      return arrayMove(prev, from, to);
    });
  }

  function rename(id: string, title: string) {
    setDraft((prev) => prev.map((m) => (m.id === id ? { ...m, title } : m)));
  }

  function reset() {
    setDraft(INITIAL);
  }

  function apply() {
    if (!isValid) return;
    applyMoves(draft.map((m) => ({ ...m, title: m.title.trim() })));
  }

  return { draft, addMoves, removeMoves, reset, reorder, apply, rename, isValid};
}