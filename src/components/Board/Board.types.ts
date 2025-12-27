export type StoneColor = 'BLACK' | 'WHITE';

export interface BoardPosition {
  row: number;
  col: number;
}

export interface StoneView {
  position: BoardPosition;
  player: StoneColor;
}

export interface BoardProps {
  dimensions: { rows: number; cols: number };
  stones: StoneView[];
  highlightLine?: BoardPosition[];
  onCellSelect?: (position: BoardPosition) => void;
}
