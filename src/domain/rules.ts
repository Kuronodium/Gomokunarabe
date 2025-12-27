/**
 * @file rules.ts
 * @summary Rule helpers for Gomoku (non-UI, minimal stubs for now).
 *
 * Responsibilities:
 * - Define victory and legality checks entrypoints.
 * - Remain framework-agnostic for reuse across platforms.
 *
 * Non-responsibilities:
 * - Rendering, state storage, or side effects.
 */

import { Board, getCell } from './board';
import { Move, Player, Position } from './types';

export interface VictoryCheckResult {
  winner: Player | null;
  line: Position[];
}

export const isPositionEmpty = (board: Board, position: Position): boolean =>
  getCell(board, position) === null;

export const applyMove = (board: Board, move: Move): Board => {
  if (!isPositionEmpty(board, move.position)) {
    return board;
  }
  return {
    ...board,
    cells: board.cells.map((row, rowIdx) =>
      row.map((cell, colIdx) =>
        rowIdx === move.position.row && colIdx === move.position.col
          ? move.player
          : cell
      )
    ),
  };
};

export const checkVictory = (_board: Board): VictoryCheckResult => {
  // Placeholder: actual 5-in-a-row logic will be implemented later.
  return { winner: null, line: [] };
};
