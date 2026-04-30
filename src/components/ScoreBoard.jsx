import styles from './ScoreBoard.module.css'

function fmtTime(secs) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function ScoreBoard({ score, puzzleNumber, totalPuzzles, elapsed }) {
  return (
    <div className={styles.scoreboard}>
      <div className={styles.pill}>
        <span className={styles.pillLabel}>Score</span>
        <span className={styles.pillValue}>{score}</span>
      </div>
      <div className={styles.pill}>
        <span className={styles.pillLabel}>Puzzle</span>
        <span className={styles.pillValue}>
          {puzzleNumber}<span className={styles.of}>/{totalPuzzles}</span>
        </span>
      </div>
      <div className={styles.pill}>
        <span className={styles.pillLabel}>Time</span>
        <span className={`${styles.pillValue} ${styles.timer}`}>{fmtTime(elapsed)}</span>
      </div>
    </div>
  )
}
