export const TOTAL_PUZZLES = 10
export const BASE_SCORE    = 100

export const TIME_BONUS_TIERS = [
  { maxSecs:  5, bonus: 100 },
  { maxSecs: 10, bonus:  75 },
  { maxSecs: 15, bonus:  50 },
  { maxSecs: 20, bonus:  25 },
  { maxSecs: 30, bonus:  10 },
]

export const LEVEL_CONFIGS = {
  easy:   { count: 2, operators: ['+', '-'],           numRange: [1, 9]  },
  medium: { count: 3, operators: ['+', '-', '*'],      numRange: [1, 12] },
  hard:   { count: 4, operators: ['+', '-', '*', '/'], numRange: [2, 12] },

  // Fraction learning levels — always two values, one operator
  fractionAdd: { count: 2, operators: ['+', '-'], numRange: [1, 9], valueType: 'fraction' },
  fractionMul: { count: 2, operators: ['*'],      numRange: [1, 9], valueType: 'fraction' },
  fractionDiv: { count: 2, operators: ['/'],      numRange: [1, 9], valueType: 'fraction' },
}

