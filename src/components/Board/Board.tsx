import React from 'react';
import { BoardProps } from './Board.types';
import { boardContainerStyle, cellStyle } from './Board.styles';

const renderGrid = (props: BoardProps) => {
  const { dimensions, stones, highlightLine, onCellSelect } = props;
  const stoneMap = new Map(stones.map((stone) => [`${stone.position.row}-${stone.position.col}`, stone.player]));
  const highlightSet = new Set((highlightLine ?? []).map((pos) => `${pos.row}-${pos.col}`));

  return Array.from({ length: dimensions.rows }).map((_, row) =>
    Array.from({ length: dimensions.cols }).map((_, col) => {
      const key = `${row}-${col}`;
      const stone = stoneMap.get(key);
      const isHighlighted = highlightSet.has(key);
      const background = isHighlighted ? '#ffe08a' : cellStyle.background;
      return (
        <div
          key={key}
          style={{ ...cellStyle, background }}
          onClick={() => onCellSelect?.({ row, col })}
          role="button"
          tabIndex={0}
        >
          {stone ? stone : ''}
        </div>
      );
    })
  );
};

export const Board: React.FC<BoardProps> = (props) => {
  const grid = renderGrid(props);
  return (
    <div
      style={{
        ...boardContainerStyle,
        gridTemplateColumns: `repeat(${props.dimensions.cols}, 1fr)`,
      }}
    >
      {grid}
    </div>
  );
};
