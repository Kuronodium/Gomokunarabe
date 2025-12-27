import React from 'react';
import { Board } from '../components/Board';
import { BoardProps } from '../components/Board/Board.types';
import { GameSnapshot } from '../state';

export interface GameScreenProps {
  state: GameSnapshot;
  onCellSelect?: BoardProps['onCellSelect'];
}

const toStoneViews = (state: GameSnapshot): BoardProps['stones'] => {
  const stones: BoardProps['stones'] = [];
  state.board.cells.forEach((row, rowIdx) =>
    row.forEach((cell, colIdx) => {
      if (cell) {
        stones.push({ position: { row: rowIdx, col: colIdx }, player: cell });
      }
    })
  );
  return stones;
};

export const GameScreen: React.FC<GameScreenProps> = ({ state, onCellSelect }) => {
  return (
    <div style={{ padding: 16 }}>
      <h1>Gomoku</h1>
      <div style={{ marginBottom: 8 }}>Current player: {state.currentPlayer}</div>
      <Board
        dimensions={state.board.size}
        stones={toStoneViews(state)}
        highlightLine={state.winningLine}
        onCellSelect={onCellSelect}
      />
      {state.winner && <div>Winner: {state.winner}</div>}
    </div>
  );
};
