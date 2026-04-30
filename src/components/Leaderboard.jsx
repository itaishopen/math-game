import { useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { getLeaderboard, clearLeaderboard } from '../utils/leaderboard.js'
import styles from './Leaderboard.module.css'
import trophyIcon  from '../assets/icons/trophy.svg'
import goldMedal   from '../assets/icons/medal-gold.svg'
import silverMedal from '../assets/icons/medal-silver.svg'
import bronzeMedal from '../assets/icons/medal-bronze.svg'

const MEDALS = [goldMedal, silverMedal, bronzeMedal]

export default function Leaderboard({ onBack }) {
  const { t } = useLang()
  const [entries, setEntries] = useState(getLeaderboard)

  function handleClear() {
    if (!window.confirm(t('leaderboard.confirmClear'))) return
    clearLeaderboard()
    setEntries([])
  }

  return (
    <div className={`screen-card ${styles.card}`}>
      <button className="back-btn" onClick={onBack}>{t('back')}</button>
      <h2 className="screen-title">
          {t('leaderboard.title')} 
        <img src={trophyIcon} alt="" width="28" height="28" className={styles.titleIcon} />
      </h2>

      {entries.length === 0 ? (
        <div className={styles.empty}>
          <p>{t('leaderboard.empty1')}</p>
          <p>{t('leaderboard.empty2')}</p>
        </div>
      ) : (
        <ol className={styles.list}>
          {entries.map((entry, i) => (
            <li key={i} className={`${styles.row} ${i < 3 ? styles.rowTop : ''}`}>
              <span className={styles.rank}>
                {i < MEDALS.length
                  ? <img src={MEDALS[i]} alt={`#${i + 1}`} width="28" height="28" />
                  : `#${i + 1}`
                }
              </span>
              <div className={styles.info}>
                <span className={styles.name}>{entry.name}</span>
                <span className={styles.meta}>{t(`levels.${entry.mode}.label`)} · {entry.date}</span>
              </div>
              <span className={styles.score}>{entry.score}</span>
            </li>
          ))}
        </ol>
      )}

      {entries.length > 0 && (
        <button className="btn btn-danger" onClick={handleClear}>
          {t('leaderboard.clearAll')}
        </button>
      )}
    </div>
  )
}
