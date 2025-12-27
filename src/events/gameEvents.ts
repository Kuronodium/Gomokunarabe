/**
 * @file gameEvents.ts
 * @summary Meaningful game events surfaced to Effects/UI layers.
 *
 * Responsibilities:
 * - Define discriminated union of game-level events.
 * - Provide helper type guards for consumers.
 *
 * Non-responsibilities:
 * - Event transport implementation or business logic.
 */

import { Player, Position } from '../domain';

export type GameEvent =
  | { type: 'STONE_PLACED'; position: Position; player: Player }
  | { type: 'TURN_CHANGED'; nextPlayer: Player }
  | { type: 'GAME_WON'; winner: Player; line: Position[] }
  | { type: 'GAME_RESET' };

export type GameEventType = GameEvent['type'];

export const isGameEvent = (event: unknown): event is GameEvent => {
  if (typeof event !== 'object' || event === null) return false;
  return 'type' in event;
};
