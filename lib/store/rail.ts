"use client";

/**
 * Carries the "moving along the rail" transition between two product
 * stages: the direction of travel and the colour of the stage being left.
 */
type RailMove = { dir: 1 | -1; from: string; to: string; at: number };
let pending: RailMove | null = null;

export function setRailMove(dir: 1 | -1, from: string, to: string) {
  pending = { dir, from, to, at: Date.now() };
}

/** Returns the pending move for `slug` (once), if it happened in the last moment. */
export function takeRailMove(slug: string): RailMove | null {
  const move = pending;
  if (!move || move.to !== slug || Date.now() - move.at > 2000) return null;
  pending = null;
  return move;
}
