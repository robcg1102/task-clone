import { useMemo, useState } from 'react';
import {
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { COLUMN_IDS, type ColumnId } from '@/shared/constants';
import type { Task } from '@/features/tasks/types';

interface UseDragAndDropParams {
  tasksByColumn: Record<ColumnId, Task[]>;
  onMoveTask: (params: {
    taskId: string;
    toColumnId: ColumnId;
    toIndex: number;
  }) => void;
}

export function useDragAndDrop({
  tasksByColumn,
  onMoveTask,
}: UseDragAndDropParams) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
  );

  const allTasksById = useMemo(() => {
    const map = new Map<string, Task>();
    COLUMN_IDS.forEach((columnId) => {
      tasksByColumn[columnId].forEach((task) => map.set(task.id, task));
    });
    return map;
  }, [tasksByColumn]);

  function findColumnOf(id: string): ColumnId | null {
    if ((COLUMN_IDS as readonly string[]).includes(id)) {
      return id as ColumnId;
    }
    const task = allTasksById.get(id);
    return task ? task.columnId : null;
  }

  function handleDragStart(event: DragStartEvent) {
    const task = allTasksById.get(String(event.active.id));
    setActiveTask(task ?? null);
  }

  function handleDragOver() {
   
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId === overId) return;

    const sourceColumn = findColumnOf(activeId);
    const targetColumn = findColumnOf(overId);
    if (!sourceColumn || !targetColumn) return;

    const targetTasks = tasksByColumn[targetColumn];
    const overIndex = targetTasks.findIndex((task) => task.id === overId);

    const toIndex = overIndex === -1 ? targetTasks.length : overIndex;

    onMoveTask({ taskId: activeId, toColumnId: targetColumn, toIndex });
  }

  return {
    sensors,
    activeTask,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    DragOverlay,
  };
}
