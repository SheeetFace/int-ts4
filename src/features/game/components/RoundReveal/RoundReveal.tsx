import { Button, Group, Stack, Text } from '@mantine/core';
import { IconRefresh } from '@tabler/icons-react';
import { MoveCard } from '../MoveCard/MoveCard';
import { ResultBanner } from '../ResultBanner/ResultBanner';
import styles from './RoundReveal.module.css';
import type { Move, RoundResult } from '../../types';

type RoundRevealProps = {
  playerMove: Move;
  computerMove: Move;
  result: RoundResult;
  onReplay: () => void;
};

export function RoundReveal({ playerMove, computerMove, result, onReplay }: RoundRevealProps) {
  return (
    <>
      <Group justify="center" gap="xl">
        <RevealSide label="You" move={playerMove} selected />
        <Text className={styles.vs} fw={900}> VS </Text>
        <RevealSide label="Computer" move={computerMove} reveal />
      </Group>

      <ResultBanner result={result} />

      <Button
        variant="gradient"
        size="md"
        radius="md"
        leftSection={<IconRefresh size={18} />}
        onClick={onReplay}
        className={styles.replay}
      >
        Play again
      </Button>
    </>
  );
}

function RevealSide({label,move,selected = false,reveal = false}: {
  label: string;
  move: Move;
  selected?: boolean;
  reveal?: boolean;
}) {
  return (
    <Stack align="center" gap={6}>
      <Text size="xs" c="dimmed" tt="uppercase" fw={900}>
        {label}
      </Text>
      <MoveCard move={move} selected={selected} reveal={reveal} />
    </Stack>
  );
}