/**
 * @file board.ts
 * @summary Core board representation and helper functions for Gomoku.
 *
 * Responsibilities:
 * - Represent the board as a 2D grid of optional players.
 * - Provide minimal helpers for querying placements.
 *
 * Non-responsibilities:
 * - Turn progression or victory evaluation.
 * - UI-layer formatting or event handling.
 */

import { BoardSize, Player, Position } from './types';

type Cell = Player | null;

export interface Board {
  size: BoardSize;
  cells: Cell[][];
}

export const createBoard = (size: BoardSize): Board => {
  const cells = Array.from({ length: size.rows }, () =>
    Array.from<Cell>({ length: size.cols }, () => null)
  );
  return { size, cells };
};

export const placeStone = (
  board: Board,
  position: Position,
  player: Player
): Board => {
  const next = board.cells.map((row) => [...row]);
  next[position.row][position.col] = player;
  return { ...board, cells: next };
};

export const getCell = (board: Board, position: Position): Cell =>
  board.cells[position.row]?.[position.col] ?? null;
