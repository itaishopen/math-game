import { useLang } from '../i18n/LangContext.jsx'
import styles from './ScoreBoard.module.css'

function fmtTime(secs) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function ScoreBoard({ score, puzzleNumber, totalPuzzles, elapsed }) {
  const { t } = useLang()

  return (
    <div className={styles.scoreboard}>
      <div className={styles.pill}>
        <span className={styles.pillLabel}>{t('scoreboard.score')}</span>
        <span className={styles.pillValue}>{score}</span>
      </div>
      <div className={styles.pill}>
        <span className={styles.pillLabel}>{t('scoreboard.puzzle')}</span>
        <span className={styles.pillValue}>
          {puzzleNumber}<span className={styles.of}>/{totalPuzzles}</span>
        </span>
      </div>
      <div className={styles.pill}>
        <span className={styles.pillLabel}>{t('scoreboard.time')}</span>
        <span className={`${styles.pillValue} ${styles.timer}`}>{fmtTime(elapsed)}</span>
      </div>
    </div>
  )
}
