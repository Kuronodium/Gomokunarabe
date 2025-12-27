import { EventBus } from '../../events';

export const registerStonePlacementEffect = (bus: EventBus) => {
  const handle = () => {
    // Placeholder: hook animations/sounds for stone placement here.
  };

  const unsubscribe = bus.subscribe('STONE_PLACED', handle);
  return unsubscribe;
};
