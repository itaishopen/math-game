import { useState } from 'react'
import { getLeaderboard, clearLeaderboard } from '../utils/leaderboard.js'
import { RANK_MEDALS } from '../constants/game.js'
import styles from './Leaderboard.module.css'

export default function Leaderboard({ onBack }) {
  const [entries, setEntries] = useState(getLeaderboard)

  function handleClear() {
    if (!window.confirm('Clear all leaderboard scores?')) return
    clearLeaderboard()
    setEntries([])
  }

  return (
    <div className={`screen-card ${styles.card}`}>
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2 className="screen-title">🏆 Leaderboard</h2>

      {entries.length === 0 ? (
        <div className={styles.empty}>
          <p>No scores yet.</p>
          <p>Complete a game to appear here!</p>
        </div>
      ) : (
        <ol className={styles.list}>
          {entries.map((entry, i) => (
            <li key={i} className={`${styles.row} ${i < 3 ? styles.rowTop : ''}`}>
              <span className={styles.rank}>{RANK_MEDALS[i] ?? `#${i + 1}`}</span>
              <div className={styles.info}>
                <span className={styles.name}>{entry.name}</span>
                <span className={styles.meta}>{entry.mode} · {entry.date}</span>
              </div>
              <span className={styles.score}>{entry.score}</span>
            </li>
          ))}
        </ol>
      )}

      {entries.length > 0 && (
        <button className="btn btn-danger" onClick={handleClear}>
          Clear All Scores
        </button>
      )}
    </div>
  )
}
