import { toFraction, fAdd, fSub, fMul, fDiv, fEquals } from './fraction.js'

/**
 * Evaluates an expression defined by alternating numbers and operators,
 * respecting standard operator precedence (* and / before + and -).
 *
 * All arithmetic is done with exact fractions so that fractional values
 * (e.g. 1/2 × 2/3) stay precise. Returns a reduced fraction object.
 *
 * numbers.length === operators.length + 1
 */
export function evaluate(numbers, operators) {
  const nums = numbers.map(toFraction)
  const ops = [...operators]

  // First pass: left-to-right multiplication and division
  let i = 0
  while (i < ops.length) {
    if (ops[i] === '*' || ops[i] === '/') {
      const val = ops[i] === '*' ? fMul(nums[i], nums[i + 1]) : fDiv(nums[i], nums[i + 1])
      nums.splice(i, 2, val)
      ops.splice(i, 1)
    } else {
      i++
    }
  }

  // Second pass: left-to-right addition and subtraction
  let result = nums[0]
  for (let j = 0; j < ops.length; j++) {
    result = ops[j] === '+' ? fAdd(result, nums[j + 1]) : fSub(result, nums[j + 1])
  }

  return result
}

/** Exact equality between a computed result and a target (fraction or number). */
export function equalToTarget(result, target) {
  return fEquals(toFraction(result), toFraction(target))
}
