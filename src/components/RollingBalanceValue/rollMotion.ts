// ABOUTME: Timing constants for the RollingBalanceValue digit roll — start delay, duration, and per-digit stagger.
// ABOUTME: Values match the armada-interface balance reveal so the odometer feels the same on both sites.

/** Same timings as the balance-roll motion tokens. Timers need the number; the CSS reads the token. */
const ROLL_START_DELAY_MS = 220

/** Digit odometer roll duration. Matches --semantic-motion-duration-balance-roll. */
const ROLL_DURATION_MS = 1000

/** Matches --semantic-motion-duration-balance-stagger. */
export const BALANCE_ROLL_DIGIT_STAGGER_MS = 70

/** Matches --semantic-motion-duration-balance-fold. */
export const BALANCE_ROLL_FOLD_MS = 450

/** Matches --semantic-motion-duration-balance-settle. */
export const BALANCE_ROLL_SETTLE_MS = 80

export function balanceRevealRollStartMs(): number {
  return ROLL_START_DELAY_MS
}

export function balanceRevealRollDurationMs(): number {
  return ROLL_DURATION_MS
}
