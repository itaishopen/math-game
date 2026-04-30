import { OPERATOR_LABELS } from '../constants/operators.js'
import styles from './FeedbackPanel.module.css'

function buildEquationStr(numbers, operators) {
  return numbers
    .map((n, i) =>
      i < operators.length ? `${n} ${OPERATOR_LABELS[operators[i]]}` : String(n)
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
  const correctEq = buildEquationStr(numbers, correctOperators)
  const playerEq  = buildEquationStr(numbers, playerOperators)

  return (
    <div className={`${styles.panel} ${correct ? styles.correct : styles.incorrect}`}>
      <div className={styles.icon}>{correct ? '🎉' : '😅'}</div>

      <p className={styles.headline}>{correct ? 'Correct!' : 'Not quite!'}</p>

      {correct && <p className={styles.points}>+{pointsEarned} points</p>}

      {!correct && (
        <div className={styles.detail}>
          <p className={styles.yourLine}>
            Your answer:{' '}
            <span className={`${styles.eqStr} ${styles.eqStrWrong}`}>{playerEq} = ?</span>
          </p>
          <p className={styles.solution}>
            Solution:{' '}
            <span className={`${styles.eqStr} ${styles.eqStrRight}`}>{correctEq} = {target}</span>
          </p>
        </div>
      )}

      <button className="btn btn-primary" onClick={onNext}>
        {isLastPuzzle ? '🏆 See Results' : 'Next Puzzle →'}
      </button>
    </div>
  )
}
