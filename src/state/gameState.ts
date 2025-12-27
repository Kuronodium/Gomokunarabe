/**
 * @file gameState.ts
 * @summary Core game state container for Gomoku.
 *
 * Responsibilities:
 * - Track the evolving game state (board, turn, history, status).
 * - Provide helpers to initialize and reset state.
 *
 * Non-responsibilities:
 * - UI formatting or animations.
 * - Direct event emission or side effects.
 */

import { Board, BoardSize, Move, Player, createBoard, applyMove, checkVictory } from '../domain';

export type GameStatus = 'READY' | 'IN_PROGRESS' | 'FINISHED';

export interface GameSnapshot {
  board: Board;
  currentPlayer: Player;
  status: GameStatus;
  moves: Move[];
  winner: Player | null;
  winningLine: { row: number; col: number }[];
}

export const DEFAULT_BOARD_SIZE: BoardSize = { rows: 15, cols: 15 };

export const createInitialState = (
  size: BoardSize = DEFAULT_BOARD_SIZE,
  firstPlayer: Player = 'BLACK'
): GameSnapshot => ({
  board: createBoard(size),
  currentPlayer: firstPlayer,
  status: 'READY',
  moves: [],
  winner: null,
  winningLine: [],
});

export const applyPlayerMove = (
  state: GameSnapshot,
  move: Move
): GameSnapshot => {
  const nextBoard = applyMove(state.board, move);
  const victory = checkVictory(nextBoard);
  const hasWinner = victory.winner !== null;

  return {
    ...state,
    board: nextBoard,
    currentPlayer: state.currentPlayer === 'BLACK' ? 'WHITE' : 'BLACK',
    status: hasWinner ? 'FINISHED' : 'IN_PROGRESS',
    winner: victory.winner,
    winningLine: victory.line,
    moves: [...state.moves, move],
  };
};
