/**
 * @file types.ts
 * @summary Core domain types for Gomoku. Pure data definitions with no UI awareness.
 *
 * Responsibilities:
 * - Define board geometry, players, and stone placements.
 * - Serve as shared types across domain/state without importing UI concerns.
 *
 * Non-responsibilities:
 * - Rendering or event handling logic.
 * - State management or persistence.
 */

export type Player = 'BLACK' | 'WHITE';

export interface Position {
  row: number;
  col: number;
}

export interface Move {
  player: Player;
  position: Position;
}

export interface BoardSize {
  rows: number;
  cols: number;
}

export interface Line {
  positions: Position[];
}
