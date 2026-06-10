import { useLang } from '../i18n/LangContext.jsx'
import { OPERATOR_LABELS } from '../constants/operators.js'
import { fFormat } from '../utils/fraction.js'
import styles from './FeedbackPanel.module.css'
import partyIcon    from '../assets/icons/party.svg'
import incorrectIcon from '../assets/icons/incorrect.svg'
import trophyIcon   from '../assets/icons/trophy.svg'

function buildEquationStr(numbers, operators) {
  return numbers
    .map((n, i) =>
      i < operators.length ? `${fFormat(n)} ${OPERATOR_LABELS[operators[i]]}` : fFormat(n)
    )
    .join(' ')
}

export default function FeedbackPanel({
  correct,
  correctOperators,
  playerOperators,
  numbers,
  target,
  pointsEarned,
  onNext,
  isLastPuzzle,
}) {
  const { t } = useLang()
  const correctEq = buildEquationStr(numbers, correctOperators)
  const playerEq  = buildEquationStr(numbers, playerOperators)

  return (
    <div className={`${styles.panel} ${correct ? styles.correct : styles.incorrect}`}>
      <div className={styles.icon}>
        <img src={correct ? partyIcon : incorrectIcon} alt={correct ? t('feedback.correct') : t('feedback.incorrect')} width="44" height="44" />
      </div>

      <p className={styles.headline}>{correct ? t('feedback.correct') : t('feedback.incorrect')}</p>

      {correct && <p className={styles.points}>+{pointsEarned} {t('feedback.points')}</p>}

      {!correct && (
        <div className={styles.detail}>
          <p className={styles.yourLine}>
            {t('feedback.yourAnswer')}{' '}
            <span className={`${styles.eqStr} ${styles.eqStrWrong}`}>{playerEq} = ?</span>
          </p>
          <p className={styles.solution}>
            {t('feedback.solution')}{' '}
            <span className={`${styles.eqStr} ${styles.eqStrRight}`}>{correctEq} = {fFormat(target)}</span>
          </p>
        </div>
      )}

      <button className="btn btn-primary" onClick={onNext}>
        {isLastPuzzle ? (
          <>
            <img src={trophyIcon} alt="" width="18" height="18" className={styles.btnIcon} />
            {t('feedback.seeResults')}
          </>
        ) : t('feedback.nextPuzzle')}
      </button>
    </div>
  )
}
