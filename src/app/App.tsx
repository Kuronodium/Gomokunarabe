import React, { useEffect, useMemo, useReducer } from 'react';
import { GameScreen } from './GameScreen';
import { createEventBus } from '../events';
import { registerEffects } from '../effects';
import { gameReducer, createInitialState, GameSnapshot } from '../state';

export const App: React.FC = () => {
  const bus = useMemo(() => createEventBus(), []);
  const [state, dispatch] = useReducer(gameReducer, undefined, () => createInitialState());

  useEffect(() => {
    const cleanup = registerEffects(bus);
    return cleanup;
  }, [bus]);

  useEffect(() => {
    if (state.winner) {
      bus.emit({ type: 'GAME_WON', winner: state.winner, line: state.winningLine });
    }
  }, [bus, state.winner, state.winningLine]);

  const handleCellSelect = (position: { row: number; col: number }) => {
    const move = { player: state.currentPlayer, position } as const;
    bus.emit({ type: 'STONE_PLACED', position, player: state.currentPlayer });
    dispatch({ type: 'PLAY_MOVE', move });
    bus.emit({
      type: 'TURN_CHANGED',
      nextPlayer: state.currentPlayer === 'BLACK' ? 'WHITE' : 'BLACK',
    });
  };

  const handleReset = (firstPlayer: GameSnapshot['currentPlayer'] = 'BLACK') => {
    dispatch({ type: 'RESET', firstPlayer });
    bus.emit({ type: 'GAME_RESET' });
  };

  return (
    <GameScreen
      state={state}
      onCellSelect={state.status !== 'FINISHED' ? handleCellSelect : undefined}
    />
  );
};
