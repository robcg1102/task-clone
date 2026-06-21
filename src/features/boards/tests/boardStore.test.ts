import { beforeEach, describe, expect, it } from 'vitest';
import { useBoardStore } from '@/features/boards/store/boardStore';

function resetStore() {
  useBoardStore.setState({ boards: [], status: 'idle', error: null });
}

describe('boardStore', () => {
  beforeEach(() => {
    resetStore();
  });

  it('creates a board and adds it to the store', async () => {
    const board = await useBoardStore.getState().addBoard({
      name: 'New Board',
      description: 'A board for testing',
    });

    const { boards } = useBoardStore.getState();
    expect(boards).toHaveLength(1);
    expect(boards[0]?.id).toBe(board.id);
    expect(boards[0]?.name).toBe('New Board');
  });

  it('edits an existing board', async () => {
    const board = await useBoardStore.getState().addBoard({ name: 'Original' });

    await useBoardStore.getState().editBoard(board.id, { name: 'Renamed' });

    const updated = useBoardStore
      .getState()
      .boards.find((b) => b.id === board.id);

    expect(updated?.name).toBe('Renamed');
  });

  it('removes a board from the store', async () => {
    const board = await useBoardStore
      .getState()
      .addBoard({ name: 'To delete' });
    expect(useBoardStore.getState().boards).toHaveLength(1);

    await useBoardStore.getState().removeBoard(board.id);

    expect(useBoardStore.getState().boards).toHaveLength(0);
  });
});
