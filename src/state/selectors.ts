/**
 * @file selectors.ts
 * @summary Derive UI-friendly projections from raw game state.
 *
 * Responsibilities:
 * - Expose memo-friendly selectors for board, status, and winners.
 * - Keep UI from depending on domain internals directly.
 *
 * Non-responsibilities:
 * - Mutating state or emitting events.
 */

import { GameSnapshot } from './gameState';

export const selectBoard = (state: GameSnapshot) => state.board;
export const selectCurrentPlayer = (state: GameSnapshot) => state.currentPlayer;
export const selectStatus = (state: GameSnapshot) => state.status;
export const selectWinner = (state: GameSnapshot) => state.winner;
export const selectWinningLine = (state: GameSnapshot) => state.winningLine;
export const selectMoveHistory = (state: GameSnapshot) => state.moves;
