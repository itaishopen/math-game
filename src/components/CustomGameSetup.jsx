import { useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { OPERATORS } from '../constants/operators.js'
import styles from './CustomGameSetup.module.css'

export default function CustomGameSetup({ onStart, onBack }) {
  const { t } = useLang()
  const [count,         setCount]         = useState(3)
  const [operators,     setOperators]     = useState(['+', '-'])
  const [valueType,     setValueType]     = useState('number')
  const [allowNegative, setAllowNegative] = useState(false)
  const [error,         setError]         = useState('')

  const VALUE_TYPES = [
    ['number',   'typeNumbers'],
    ['fraction', 'typeFractions'],
    ['mixed',    'typeBoth'],
  ]

  function toggleOp(id) {
    setError('')
    setOperators((prev) =>
      prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]
    )
  }

  function handleStart() {
    if (operators.length === 0) {
      setError(t('customSetup.errorNoOp'))
      return
    }
    onStart({ count, operators, numRange: [1, 12], allowNegative, valueType })
  }

  return (
    <div className="screen-card">
      <button className="back-btn" onClick={onBack}>{t('back')}</button>
      <h2 className="screen-title">{t('customSetup.title')}</h2>

      <div className={styles.section}>
        <label className={styles.label}>
          {t('customSetup.valueCount')} <strong>{count}</strong>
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
            <span key={n} className={n === count ? styles.tickActive : ''}>{n}</span>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>{t('customSetup.operators')}</label>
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

      <div className={styles.section}>
        <label className={styles.label}>{t('customSetup.valueType')}</label>
        <div className={styles.typeRow}>
          {VALUE_TYPES.map(([val, key]) => (
            <button
              key={val}
              className={`${styles.typeBtn} ${valueType === val ? styles.typeBtnOn : ''}`}
              onClick={() => setValueType(val)}
            >
              {t(`customSetup.${key}`)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>{t('customSetup.options')}</label>
        <button
          className={`${styles.optionToggle} ${allowNegative ? styles.optionToggleOn : ''}`}
          onClick={() => setAllowNegative((v) => !v)}
        >
          <span className={styles.optionCheck}>{allowNegative ? '✓' : ''}</span>
          {t('customSetup.allowNegative')}
        </button>
      </div>

      {error && <p className={styles.errorMsg}>{error}</p>}

      <button className="btn btn-primary btn-xl" onClick={handleStart}>
        {t('customSetup.startGame')}
      </button>
    </div>
  )
}
