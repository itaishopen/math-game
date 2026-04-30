import styles from './StartScreen.module.css'

const FLOATING_SYMBOLS = ['+', '−', '×', '÷', '=', '?']

export default function StartScreen({ onPlay, onLeaderboard }) {
  return (
    <div className={styles.startScreen}>
      {FLOATING_SYMBOLS.map((sym, i) => (
        <span key={i} className={styles.floatingSymbol} style={{ '--i': i }}>
          {sym}
        </span>
      ))}

      <div className={styles.hero}>
        <div className={styles.logo}>🧮</div>
        <h1 className={styles.title}>Operator<br />Quest</h1>
        <p className={styles.subtitle}>
          Place the missing operators to make each equation true!
        </p>
      </div>

      <div className={styles.actions}>
        <button className="btn btn-primary btn-xl" onClick={onPlay}>
          🎮&nbsp; Play Now
        </button>
        <button className="btn btn-ghost btn-xl" onClick={onLeaderboard}>
          🏆&nbsp; Leaderboard
        </button>
      </div>
    </div>
  )
}
