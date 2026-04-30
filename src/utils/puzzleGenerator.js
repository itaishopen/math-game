import { evaluate } from './evaluate.js'
import { LEVEL_CONFIGS } from '../constants/game.js'

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

/**
 * Generates a puzzle guaranteed to have a valid integer solution.
 *
 * Strategy: pick numbers + operators first, compute the answer, then expose
 * the answer as the target and hide the operators from the player.
 *
 * @param {string|object} levelOrConfig
 * @returns {{ numbers, operators, target, allowedOperators, level }}
 */
export function generatePuzzle(levelOrConfig) {
  let count, allowedOperators, numRange, level, allowNegative

  if (typeof levelOrConfig === 'string') {
    const cfg        = LEVEL_CONFIGS[levelOrConfig]
    count            = cfg.count
    allowedOperators = cfg.operators
    numRange         = cfg.numRange
    level            = levelOrConfig
    allowNegative    = level === 'hard'   // only hard allows negative targets
  } else {
    count            = levelOrConfig.count
    allowedOperators = levelOrConfig.operators
    numRange         = levelOrConfig.numRange ?? [1, 12]
    level            = 'custom'
    allowNegative    = levelOrConfig.allowNegative === true
  }

  for (let attempt = 0; attempt < 500; attempt++) {
    const numbers   = Array.from({ length: count }, () => randomInt(numRange[0], numRange[1]))
    const operators = Array.from({ length: count - 1 }, () => randomItem(allowedOperators))

    const result = evaluate(numbers, operators)

    if (Math.abs(result - Math.round(result)) > 1e-9) continue   // must be integer
    const target = Math.round(result)

    if (!allowNegative && target < 0) continue
    if (target < -99 || target > 999) continue                   // keep target friendly

    return { numbers, operators, target, allowedOperators, level }
  }

  // Fallback: guaranteed simple puzzle
  const op      = allowedOperators.includes('+') ? '+' : allowedOperators[0]
  const numbers = [randomInt(1, 5), randomInt(1, 5)]
  return {
    numbers,
    operators: [op],
    target:    evaluate(numbers, [op]),
    allowedOperators,
    level,
  }
}
