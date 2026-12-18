import { ActionIcon, Badge, Group, Paper, Text, TextInput } from '@mantine/core';
import { IconGripVertical } from '@tabler/icons-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Move } from '../../types';

type SortableMoveItemProps = {
  move: Move;
  index: number;
  onRename: (id: string, title: string) => void;
};

export function SortableMoveItem({ move, index, onRename }: SortableMoveItemProps) {
  const { listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: move.id });

  return (
    <Paper
      ref={setNodeRef}
      withBorder
      radius="md"
      p="xs"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.6 : 1,
        zIndex: isDragging ? 1 : undefined,
      }}
    >
      <Group gap="xs">
        <ActionIcon
          variant="subtle"
          color="gray"
          style={{ cursor: 'grab'}}
          {...listeners}
        >
          <IconGripVertical size={18} />
        </ActionIcon>
        <Badge variant="default" miw={28} px="xs">
          {index + 1}
        </Badge>
        <Text span size="lg">
          {move.emoji}
        </Text>
         <TextInput
           flex={1}
           size="sm"
           value={move.title}
           maxLength={24}
           onChange={(e) => onRename(move.id, e.currentTarget.value)}
         />
      </Group>
    </Paper>
  );
}