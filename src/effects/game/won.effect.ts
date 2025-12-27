import { EventBus } from '../../events';

export const registerGameWonEffect = (bus: EventBus) => {
  const handle = () => {
    // Placeholder: trigger win animations, sounds, or UI banners.
  };

  const unsubscribe = bus.subscribe('GAME_WON', handle);
  return unsubscribe;
};
