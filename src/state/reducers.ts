import { GameSnapshot, applyPlayerMove, createInitialState } from './gameState';
import { Move, Player, BoardSize } from '../domain';

export type GameAction =
  | { type: 'RESET'; size?: BoardSize; firstPlayer?: Player }
  | { type: 'PLAY_MOVE'; move: Move };

export const gameReducer = (state: GameSnapshot, action: GameAction): GameSnapshot => {
  switch (action.type) {
    case 'RESET':
      return createInitialState(action.size, action.firstPlayer ?? 'BLACK');
    case 'PLAY_MOVE':
      return applyPlayerMove(state, action.move);
    default:
      return state;
  }
};
