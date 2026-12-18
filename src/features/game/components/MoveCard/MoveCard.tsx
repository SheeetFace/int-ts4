import { Text } from '@mantine/core';
import cx from 'clsx';

import styles from './MoveCard.module.css';

type MoveCardProps = {
  move: { title: string; emoji: string };
  onClick?: () => void;
  selected?: boolean;
  reveal?: boolean;
  delay?: number;
};

export function MoveCard({ move, onClick, selected = false, reveal = false, delay = 0 }: MoveCardProps) {

  const className = cx(
    styles.card,
    onClick && styles.interactive,
    selected && styles.selected,
    reveal && styles.reveal
  );

  return (
    <button
      className={className}
      onClick={onClick}
      style={{ animationDelay: `${delay}ms`}}
    >
      <span className={styles.emoji}>{move.emoji}</span>
      <Text fw={600} tt="uppercase">{move.title}</Text>
    </button>
  );
}