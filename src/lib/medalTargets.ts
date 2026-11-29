// Score targets for the Bronze, Silver, Gold and Platinum medals, per mode.
//
// The Daily's targets were tuned for a 10-move round, and every mode used to
// borrow them. That did not fit modes with a different length or scoring: a
// steady Time Attack run passed Platinum before the clock ran down, and in
// Survival and Zen, which have no fixed end, the medals said nothing.
//
// Each mode's targets are scaled from the Daily's so that the same standard of
// play earns the same medal. The scale comes from playing every mode with the
// same three test players (short words, mid-length words, longest words) and
// comparing their typical final scores with the Daily's (November 2026).
//
// A mode with no entry here has no medals, and its HUD shows the personal
// best instead: Zen (the no-pressure mode, with hints and undo), Survival
// (measured in waves; its combo multiplier makes scores run away), and
// Endless and Puzzle, which never had them.
//
// The README's "Medals" table repeats these numbers: change both together.

export type MedalTargets = { bronze: number; silver: number; gold: number; platinum: number };

const DAILY_TARGETS: MedalTargets = { bronze: 1500, silver: 2500, gold: 4000, platinum: 6000 };

const TARGETS_BY_MODE: Record<string, MedalTargets> = {
  daily: DAILY_TARGETS,
  daily_5x5: DAILY_TARGETS,
  practice: DAILY_TARGETS,
  // 15 moves against the Daily's 10, but the reshuffle breaks up long words:
  // the test players scored about 1.2 times their Daily scores.
  chaos: { bronze: 1800, silver: 3000, gold: 4800, platinum: 7200 },
  // Each word adds time and raises the speed multiplier, so the score climbs
  // steeply with pace. Bronze is about ten short words; Platinum needs a word
  // every five seconds or so for the whole run.
  time_attack: { bronze: 1500, silver: 4000, gold: 7000, platinum: 12000 },
  // A Classic round has no fixed end, so its medals mark how far a session
  // has gone: roughly 15, 30, 50 and 80 short words.
  classic: { bronze: 3000, silver: 6000, gold: 10000, platinum: 16000 },
};

/** The mode's medal targets, or null when the mode awards no medals. */
export function medalTargetsFor(mode: string): MedalTargets | null {
  return TARGETS_BY_MODE[mode] ?? null;
}
