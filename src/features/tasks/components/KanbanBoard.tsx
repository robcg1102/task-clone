import { DndContext } from '@dnd-kit/core';
import { COLUMN_IDS, type ColumnId } from '@/shared/constants';
import type { Task } from '@/features/tasks/types';
import { KanbanColumn } from '@/features/tasks/components/KanbanColumn';
import { TaskCard } from '@/features/tasks/components/TaskCard';
import { useDragAndDrop } from '@/features/tasks/hooks/useDragAndDrop';

export interface KanbanBoardProps {
  tasksByColumn: Record<ColumnId, Task[]>;
  onTaskClick: (task: Task) => void;
  onAddTask: (columnId: ColumnId) => void;
  onMoveTask: (params: {
    taskId: string;
    toColumnId: ColumnId;
    toIndex: number;
  }) => void;
}

export function KanbanBoard({
  tasksByColumn,
  onTaskClick,
  onAddTask,
  onMoveTask,
}: KanbanBoardProps) {
  const {
    sensors,
    activeTask,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    DragOverlay,
  } = useDragAndDrop({ tasksByColumn, onMoveTask });

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-full gap-4 overflow-x-auto pb-4">
        {COLUMN_IDS.map((columnId) => (
          <KanbanColumn
            key={columnId}
            columnId={columnId}
            tasks={tasksByColumn[columnId]}
            onTaskClick={onTaskClick}
            onAddTask={onAddTask}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="w-72 rotate-2 opacity-95">
            <TaskCard task={activeTask} onClick={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
