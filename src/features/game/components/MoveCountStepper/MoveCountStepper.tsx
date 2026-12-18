import { ActionIcon, Badge, Group, Text } from '@mantine/core';
import { IconMinus, IconPlus } from '@tabler/icons-react';
import { MIN_MOVES } from '../../../../core/constants';

type MoveCountStepperProps = {
  count: number;
  onAdd: () => void;
  onRemove: () => void;
};

export function MoveCountStepper({ count, onAdd, onRemove }: MoveCountStepperProps) {
  return (
    <Group justify="space-between" wrap="nowrap">
      <div>
        <Text fw={600}>Moves</Text>
        <Text size="xs" c="dimmed">
          Minimum {MIN_MOVES}
        </Text>
      </div>
      <Group gap="xs" wrap="nowrap">
        <ActionIcon
          variant="default"
          size="lg"
          radius="md"
          onClick={onRemove}
          disabled={count <= MIN_MOVES}
        >
          <IconMinus size={18} />
        </ActionIcon>
        <Badge size="lg" w={48} style={{ textAlign: 'center' }}>
          {count}
        </Badge>
        <ActionIcon variant="default" size="lg" radius="md" onClick={onAdd}>
          <IconPlus size={18} />
        </ActionIcon>
      </Group>
    </Group>
  );
}