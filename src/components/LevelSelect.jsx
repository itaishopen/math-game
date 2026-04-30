import { LEVELS } from '../constants/levels.js'
import styles from './LevelSelect.module.css'

export default function LevelSelect({ onSelect, onBack }) {
  return (
    <div className="screen-card">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2 className="screen-title">Choose a Level</h2>

      <div className={styles.grid}>
        {LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            className={styles.card}
            style={{ '--accent': lvl.color }}
            onClick={() => onSelect(lvl.id)}
          >
            <span className={styles.emoji}>{lvl.emoji}</span>
            <span className={styles.name}>{lvl.label}</span>
            <span className={styles.desc}>{lvl.desc}</span>
            {lvl.stars > 0 && (
              <span className={styles.stars}>
                {'★'.repeat(lvl.stars)}{'☆'.repeat(3 - lvl.stars)}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
