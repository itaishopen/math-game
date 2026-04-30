export const OPERATORS = [
  { id: '+', label: '+', color: '#22c55e' },
  { id: '-', label: '−', color: '#ef4444' },
  { id: '*', label: '×', color: '#f59e0b' },
  { id: '/', label: '÷', color: '#8b5cf6' },
]

/** Maps operator id → display symbol */
export const OPERATOR_LABELS = Object.fromEntries(
  OPERATORS.map((op) => [op.id, op.label])
)
