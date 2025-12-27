import { EventBus } from '../events';
import { registerStonePlacementEffect } from './stone';
import { registerGameWonEffect } from './game';

export const registerEffects = (bus: EventBus) => {
  const cleanups = [registerStonePlacementEffect(bus), registerGameWonEffect(bus)];
  return () => cleanups.forEach((cleanup) => cleanup());
};

export * from './stone';
export * from './game';
