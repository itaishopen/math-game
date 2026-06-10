import { OPERATOR_LABELS } from '../constants/operators.js'
import { isFraction } from '../utils/fraction.js'
import styles from './EquationDisplay.module.css'

/** Renders a value as a plain number or a stacked fraction (e.g. 3 over 4). */
function ValueDisplay({ value }) {
  if (isFraction(value) && value.d !== 1) {
    const negative = value.n < 0
    return (
      <span className={styles.frac}>
        {negative && <span className={styles.fracSign}>−</span>}
        <span className={styles.fracStack}>
          <span className={styles.fracNum}>{Math.abs(value.n)}</span>
          <span className={styles.fracBar} />
          <span className={styles.fracDen}>{value.d}</span>
        </span>
      </span>
    )
  }
  return <>{isFraction(value) ? value.n : value}</>
}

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
            <div className={styles.number}><ValueDisplay value={num} /></div>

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
      <div className={styles.target}><ValueDisplay value={target} /></div>
    </div>
  )
}
