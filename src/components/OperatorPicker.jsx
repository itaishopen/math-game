import { OPERATORS } from '../constants/operators.js'
import styles from './OperatorPicker.module.css'

export default function OperatorPicker({ allowedOperators, onSelect, disabled }) {
  const ops = OPERATORS.filter((o) => allowedOperators.includes(o.id))

  return (
    <div className={styles.picker}>
      <p className={styles.hint}>Tap an operator to place it in the active slot</p>
      <div className={styles.row}>
        {ops.map((op) => (
          <button
            key={op.id}
            className={styles.btn}
            style={{ '--op-color': op.color }}
            onClick={() => onSelect(op.id)}
            disabled={disabled}
            aria-label={`Operator ${op.label}`}
          >
            {op.label}
          </button>
        ))}
      </div>
    </div>
  )
}
