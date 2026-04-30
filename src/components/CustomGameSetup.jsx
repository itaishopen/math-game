import { useState } from 'react'
import { OPERATORS } from '../constants/operators.js'
import styles from './CustomGameSetup.module.css'

export default function CustomGameSetup({ onStart, onBack }) {
  const [count,     setCount]     = useState(3)
  const [operators, setOperators] = useState(['+', '-'])
  const [error,     setError]     = useState('')

  function toggleOp(id) {
    setError('')
    setOperators((prev) =>
      prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]
    )
  }

  function handleStart() {
    if (operators.length === 0) {
      setError('Please select at least one operator.')
      return
    }
    onStart({ count, operators, numRange: [1, 12] })
  }

  return (
    <div className="screen-card">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2 className="screen-title">Custom Mode</h2>

      <div className={styles.section}>
        <label className={styles.label}>
          Number of values: <strong>{count}</strong>
        </label>
        <input
          type="range"
          min={2}
          max={6}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          className={styles.slider}
        />
        <div className={styles.ticks}>
          {[2, 3, 4, 5, 6].map((n) => (
            <span key={n} className={n === count ? styles.tickActive : ''}>
              {n}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Available operators:</label>
        <div className={styles.toggleRow}>
          {OPERATORS.map((op) => (
            <button
              key={op.id}
              className={`${styles.toggle} ${operators.includes(op.id) ? styles.toggleOn : ''}`}
              style={{ '--op-color': op.color }}
              onClick={() => toggleOp(op.id)}
            >
              {op.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className={styles.errorMsg}>{error}</p>}

      <button className="btn btn-primary btn-xl" onClick={handleStart}>
        Start Game →
      </button>
    </div>
  )
}
