export type StoneColor = 'BLACK' | 'WHITE';

export interface StoneProps {
  color: StoneColor;
  isWinner?: boolean;
}
