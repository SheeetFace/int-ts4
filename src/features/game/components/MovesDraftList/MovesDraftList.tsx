import { ScrollArea, Stack} from '@mantine/core';
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableMoveItem } from '../SortableMoveItem/SortableMoveItem';
import type { Move } from '../../types';
import type { DragEndEvent } from '@dnd-kit/core';

type MovesDraftListProps = {
  moves: Move[];
  onRename: (id: string, title: string) => void;
  onReorder: (activeId: string, overId: string) => void;
}

export function MovesDraftList({ moves, onRename, onReorder }: MovesDraftListProps) {

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (over && active.id !== over.id) onReorder(String(active.id), String(over.id));
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={moves.map((m) => m.id)} strategy={verticalListSortingStrategy}>
        <ScrollArea.Autosize mah={300}>
          <Stack gap="xs">
            {moves.map((move, index) => (
              <SortableMoveItem key={move.id} move={move} index={index} onRename={onRename} />
            ))}
          </Stack>
        </ScrollArea.Autosize>
      </SortableContext>
    </DndContext>
  );
}