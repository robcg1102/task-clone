import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { BoardCard } from '@/features/boards/components/BoardCard';
import type { BoardSummary } from '@/features/boards/types';

const board: BoardSummary = {
  id: 'board_1',
  name: 'App flujo de trabajo',
  description: 'Sprint número 6',
  color: '#4F46E5',
  createdAt: '2026-06-01T00:00:00.000Z',
  updatedAt: '2026-06-10T00:00:00.000Z',
  columnCount: 4,
  taskCount: 7,
};

function renderBoardCard(overrides: Partial<BoardSummary> = {}) {
  return render(
    <MemoryRouter>
      <BoardCard
        board={{ ...board, ...overrides }}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    </MemoryRouter>,
  );
}

describe('BoardCard', () => {
  it('renders the board name and description', () => {
    renderBoardCard();
    expect(screen.getByText('App flujo de trabajo')).toBeInTheDocument();
    expect(screen.getByText('Sprint número 6')).toBeInTheDocument();
  });

  it('renders the column and task counts', () => {
    renderBoardCard();
    expect(screen.getByText(/4 columns/)).toBeInTheDocument();
    expect(screen.getByText(/7 tasks/)).toBeInTheDocument();
  });

  it('renders singular task count correctly', () => {
    renderBoardCard({ taskCount: 1 });
    expect(screen.getByText(/1 tasks/)).toBeInTheDocument();
  });
});
