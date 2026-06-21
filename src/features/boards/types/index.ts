export interface Board {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBoardInput {
  name: string;
  description?: string;
  color?: string;
}

export interface UpdateBoardInput {
  name?: string;
  description?: string;
  color?: string;
}


export interface BoardSummary extends Board {
  columnCount: number;
  taskCount: number;
}
