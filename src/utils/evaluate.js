/**
 * Evaluates an expression defined by alternating numbers and operators,
 * respecting standard operator precedence (* and / before + and -).
 *
 * numbers.length === operators.length + 1
 */
export function evaluate(numbers, operators) {
  const nums = numbers.map(Number);
  const ops = [...operators];

  // First pass: left-to-right multiplication and division
  let i = 0;
  while (i < ops.length) {
    if (ops[i] === '*' || ops[i] === '/') {
      const val =
        ops[i] === '*' ? nums[i] * nums[i + 1] : nums[i] / nums[i + 1];
      nums.splice(i, 2, val);
      ops.splice(i, 1);
    } else {
      i++;
    }
  }

  // Second pass: left-to-right addition and subtraction
  let result = nums[0];
  for (let j = 0; j < ops.length; j++) {
    result = ops[j] === '+' ? result + nums[j + 1] : result - nums[j + 1];
  }

  return result;
}

/** Tolerance-based equality for floating-point results. */
export function equalToTarget(result, target) {
  return Math.abs(result - target) < 0.001;
}
