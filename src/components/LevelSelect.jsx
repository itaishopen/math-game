import { useLang } from '../i18n/LangContext.jsx'
import { LEVELS } from '../constants/levels.js'
import styles from './LevelSelect.module.css'
import sproutIcon   from '../assets/icons/sprout.svg'
import fireIcon     from '../assets/icons/fire.svg'
import lightningIcon from '../assets/icons/lightning.svg'
import gearIcon     from '../assets/icons/gear.svg'

const LEVEL_ICONS = { sprout: sproutIcon, fire: fireIcon, lightning: lightningIcon, gear: gearIcon }

export default function LevelSelect({ onSelect, onBack }) {
  const { t } = useLang()

  return (
    <div className="screen-card">
      <button className="back-btn" onClick={onBack}>{t('back')}</button>
      <h2 className="screen-title">{t('levelSelect.title')}</h2>

      <div className={styles.grid}>
        {LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            className={styles.card}
            style={{ '--accent': lvl.color }}
            onClick={() => onSelect(lvl.id)}
          >
            <img src={LEVEL_ICONS[lvl.icon]} alt={t(`levels.${lvl.id}.label`)} className={styles.icon} width="38" height="38" />
            <span className={styles.name}>{t(`levels.${lvl.id}.label`)}</span>
            <span className={styles.desc}>{t(`levels.${lvl.id}.desc`)}</span>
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
