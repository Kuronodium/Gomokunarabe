/**
 * @file eventBus.ts
 * @summary Lightweight pub/sub for game events, decoupling effects from state.
 *
 * Responsibilities:
 * - Allow subscribers to react to specific event types.
 * - Provide emit/subscribe/unsubscribe primitives.
 *
 * Non-responsibilities:
 * - Persisting or replaying events.
 * - Cross-tab or network transport.
 */

import { GameEvent, GameEventType } from './gameEvents';

type Handler = (event: GameEvent) => void;

type Subscription = {
  type: GameEventType;
  handler: Handler;
};

export interface EventBus {
  emit: (event: GameEvent) => void;
  subscribe: (type: GameEventType, handler: Handler) => () => void;
}

export const createEventBus = (): EventBus => {
  const subscriptions: Subscription[] = [];

  const emit = (event: GameEvent) => {
    subscriptions
      .filter((sub) => sub.type === event.type)
      .forEach((sub) => sub.handler(event));
  };

  const subscribe = (type: GameEventType, handler: Handler) => {
    const sub: Subscription = { type, handler };
    subscriptions.push(sub);
    return () => {
      const idx = subscriptions.indexOf(sub);
      if (idx >= 0) {
        subscriptions.splice(idx, 1);
      }
    };
  };

  return { emit, subscribe };
};
