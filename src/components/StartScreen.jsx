import { useLang } from '../i18n/LangContext.jsx'
import styles from './StartScreen.module.css'
import abacusIcon  from '../assets/icons/abacus.svg'
import gamepadIcon from '../assets/icons/gamepad.svg'
import trophyIcon  from '../assets/icons/trophy.svg'

const FLOATING_SYMBOLS = ['+', '−', '×', '÷', '=', '?']

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'he', label: 'עברית'   },
  { code: 'nl', label: 'NL'      },
]

export default function StartScreen({ onPlay, onLeaderboard }) {
  const { lang, setLang, t } = useLang()

  return (
    <div className={styles.startScreen}>
      {FLOATING_SYMBOLS.map((sym, i) => (
        <span key={i} className={styles.floatingSymbol} style={{ '--i': i }}>
          {sym}
        </span>
      ))}

      <div className={styles.langPicker}>
        {LANGUAGES.map(({ code, label }) => (
          <button
            key={code}
            className={`${styles.langBtn} ${lang === code ? styles.langBtnActive : ''}`}
            onClick={() => setLang(code)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.hero}>
        <div className={styles.logo}>
          <img src={abacusIcon} alt="Abacus" width="80" height="80" />
        </div>
        <h1 className={styles.title}>Operator<br />Quest</h1>
        <p className={styles.subtitle}>{t('start.subtitle')}</p>
      </div>

      <div className={styles.actions}>
        <button className="btn btn-primary btn-xl" onClick={onPlay}>
          <img src={gamepadIcon} alt="" width="24" height="24" className={styles.btnIcon} />
          {t('start.playNow')}
        </button>
        <button className="btn btn-ghost btn-xl" onClick={onLeaderboard}>
          <img src={trophyIcon} alt="" width="24" height="24" className={styles.btnIcon} />
          {t('start.leaderboard')}
        </button>
      </div>
    </div>
  )
}
