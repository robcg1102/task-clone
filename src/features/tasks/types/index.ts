import type { LabelColorId, Priority } from '@/shared/constants';
import type { ColumnId } from '@/shared/constants';

export interface TaskLabel {
  id: string;
  name: string;
  color: LabelColorId;
}

export interface Task {
  id: string;
  boardId: string;
  columnId: ColumnId;
  title: string;
  description: string;
  priority: Priority;
  assignee: string | null;
  labels: TaskLabel[];
  createdAt: string;
  updatedAt: string;
  order: number;
}

export interface CreateTaskInput {
  boardId: string;
  columnId: ColumnId;
  title: string;
  description?: string;
  priority?: Priority;
  assignee?: string | null;
  labels?: TaskLabel[];
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: Priority;
  assignee?: string | null;
  labels?: TaskLabel[];
  columnId?: ColumnId;
  order?: number;
}
