import { MOTION_DURATION_MS } from '../../generated/motion'

const ROLL_START_DELAY_MS = MOTION_DURATION_MS['balance-roll-start']
const ROLL_DURATION_MS = MOTION_DURATION_MS['balance-roll']

export const BALANCE_ROLL_DIGIT_STAGGER_MS = MOTION_DURATION_MS['balance-stagger']
export const BALANCE_ROLL_FOLD_MS = MOTION_DURATION_MS['balance-fold']
export const BALANCE_ROLL_SETTLE_MS = MOTION_DURATION_MS['balance-settle']

export function balanceRevealRollStartMs(): number {
  return ROLL_START_DELAY_MS
}

export function balanceRevealRollDurationMs(): number {
  return ROLL_DURATION_MS
}
