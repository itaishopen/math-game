import { evaluate } from './evaluate.js'
import { LEVEL_CONFIGS } from '../constants/game.js'
import { makeFraction, fToNumber } from './fraction.js'

const DENOMS = [2, 3, 4, 5, 6]
const MAX_DENOM = 12 // keep fraction answers readable
const MAX_FRAC_VALUE = 30 // keep fraction answers friendly

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

/** A genuine (non-whole) fraction with a small denominator, e.g. 3/4. */
function randomProperFraction() {
  let n, d
  do {
    d = randomItem(DENOMS)
    n = randomInt(1, 2 * d)
  } while (n % d === 0) // reject whole numbers so it actually looks like a fraction
  return makeFraction(n, d)
}

/** Builds a single value according to the requested value type. */
function makeValue(valueType, numRange) {
  if (valueType === 'fraction') return randomProperFraction()
  if (valueType === 'mixed') {
    return Math.random() < 0.5 ? randomProperFraction() : randomInt(numRange[0], numRange[1])
  }
  return randomInt(numRange[0], numRange[1])
}

/**
 * Generates a puzzle guaranteed to have a valid solution.
 *
 * Strategy: pick numbers + operators first, compute the answer, then expose
 * the answer as the target and hide the operators from the player.
 *
 * Values may be whole numbers, fractions, or a mix, depending on the level
 * or custom config (valueType: 'number' | 'fraction' | 'mixed').
 *
 * @param {string|object} levelOrConfig
 * @returns {{ numbers, operators, target, allowedOperators, level, valueType }}
 */
export function generatePuzzle(levelOrConfig) {
  let count, allowedOperators, numRange, level, allowNegative, valueType

  if (typeof levelOrConfig === 'string') {
    const cfg        = LEVEL_CONFIGS[levelOrConfig]
    count            = cfg.count
    allowedOperators = cfg.operators
    numRange         = cfg.numRange
    level            = levelOrConfig
    valueType        = cfg.valueType ?? 'number'
    allowNegative    = level === 'hard'   // only hard allows negative targets
  } else {
    count            = levelOrConfig.count
    allowedOperators = levelOrConfig.operators
    numRange         = levelOrConfig.numRange ?? [1, 12]
    level            = 'custom'
    valueType        = levelOrConfig.valueType ?? 'number'
    allowNegative    = levelOrConfig.allowNegative === true
  }

  const usesFractions = valueType !== 'number'

  for (let attempt = 0; attempt < 800; attempt++) {
    const numbers   = Array.from({ length: count }, () => makeValue(valueType, numRange))
    const operators = Array.from({ length: count - 1 }, () => randomItem(allowedOperators))

    const result = evaluate(numbers, operators)   // exact fraction

    if (!allowNegative && result.n < 0) continue

    if (usesFractions) {
      if (result.d > MAX_DENOM) continue
      const v = fToNumber(result)
      if (v < -MAX_FRAC_VALUE || v > MAX_FRAC_VALUE) continue
      // In pure-fraction mode, mostly prefer a fractional answer (keeps it educational)
      if (valueType === 'fraction' && result.d === 1 && Math.random() < 0.8) continue
    } else {
      if (result.d !== 1) continue                // must be a whole number
      if (result.n < -99 || result.n > 999) continue
    }

    const target = result.d === 1 ? result.n : result
    return { numbers, operators, target, allowedOperators, level, valueType }
  }

  // Fallback: guaranteed simple puzzle
  const op      = allowedOperators.includes('+') ? '+' : allowedOperators[0]
  const numbers = usesFractions
    ? [randomProperFraction(), randomProperFraction()]
    : [randomInt(1, 5), randomInt(1, 5)]
  const result  = evaluate(numbers, [op])
  const target  = result.d === 1 ? result.n : result
  return { numbers, operators: [op], target, allowedOperators, level, valueType }
}
