import { OPERATOR_LABELS } from '../constants/operators.js'
import styles from './EquationDisplay.module.css'

export default function EquationDisplay({
  numbers,
  selectedOps,
  activeSlot,
  onSlotClick,
  target,
  submitted,
}) {
  const compact = numbers.length >= 4

  return (
    <div className={`${styles.wrap} ${compact ? styles.compact : ''}`}>
      <div className={styles.lhs}>
        {numbers.map((num, i) => (
          <div key={i} className={styles.cellGroup}>
            <div className={styles.number}>{num}</div>

            {i < numbers.length - 1 && (
              <button
                className={[
                  styles.slot,
                  selectedOps[i] ? styles.slotFilled : styles.slotEmpty,
                  activeSlot === i && !submitted ? styles.slotActive : '',
                ].join(' ')}
                onClick={() => !submitted && onSlotClick(i)}
                aria-label={`Operator slot ${i + 1}`}
              >
                {selectedOps[i] ? OPERATOR_LABELS[selectedOps[i]] : '?'}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className={styles.equals}>=</div>
      <div className={styles.target}>{target}</div>
    </div>
  )
}
