import { useState } from 'react';
import { Group, Stack, Title, Box } from '@mantine/core';
import { MoveCard } from '../MoveCard/MoveCard';
import { getBeatenMoves } from '../../../../core/rules';
import { IconSwords } from '@tabler/icons-react';
import styles from './MovePicker.module.css'
import type { MoveId, Move } from '../../types';

type MovePickerProps = {
  moves: Move[]
  onPick: (id: MoveId) => void;
};

export function MovePicker({ moves, onPick }: MovePickerProps) {

  const [hover, setHover] = useState<MoveId | null>(null);
  const active = moves.find((m) => m.id === hover)?.id ?? null;
  const beaten = active ? new Set(getBeatenMoves(moves, active).map((m) => m.id)) : null;

  return (
    <>
      <Stack gap={4} align="center">
        <Title >Make your move ({moves.length})</Title>
      </Stack>

      <Group justify="center" gap="lg">
        {moves.map((move, i) => {
          const isBeaten = beaten?.has(move.id) ?? false;

          return (
            <Box
              key={move.id}
              onMouseEnter={() => setHover(move.id)}
              onMouseLeave={() => setHover(null)}
            >
              <MoveCard move={move} delay={i * 70} onClick={() => onPick(move.id)} />
              <Box className={styles.beatenSlot}>
                <IconSwords
                  size={18}
                  stroke={2}
                  className={styles.beatenIcon}
                  data-beaten={isBeaten}
                />
              </Box>
            </Box>
          );
        })}
      </Group>
    </>
  )
}