import { useState, useEffect } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { generatePuzzle }        from '../utils/puzzleGenerator.js'
import { evaluate, equalToTarget } from '../utils/evaluate.js'
import { saveScore }             from '../utils/leaderboard.js'
import { TOTAL_PUZZLES, BASE_SCORE, TIME_BONUS_TIERS } from '../constants/game.js'
import { playSuccess, playFailure, playFanfare } from '../utils/sounds.js'
import ScoreBoard      from './ScoreBoard.jsx'
import EquationDisplay from './EquationDisplay.jsx'
import OperatorPicker  from './OperatorPicker.jsx'
import FeedbackPanel   from './FeedbackPanel.jsx'
import ConfirmModal    from './ConfirmModal.jsx'
import trophyIcon      from '../assets/icons/trophy.svg'
import styles from './GameBoard.module.css'

function calcTimeBonus(secs) {
  const tier = TIME_BONUS_TIERS.find((t) => secs <= t.maxSecs)
  return tier ? tier.bonus : 0
}

function initPuzzleState(config) {
  const puzzle = generatePuzzle(config)
  return {
    puzzle,
    selectedOps:   Array(puzzle.numbers.length - 1).fill(null),
    activeSlot:    0,
    submitted:     false,
    correct:       false,
    pointsEarned:  0,
    puzzleElapsed: 0,
  }
}

export default function GameBoard({ config, onBack, onChangeLevel, onLeaderboard }) {
  const { t } = useLang()

  const modeKey   = typeof config === 'string' ? config : 'custom'
  const modeLabel = t(`levels.${modeKey}.label`)

  const CONFIRM_MESSAGES = {
    back:        t('game.quitMsg'),
    changeLevel: t('game.changeLevelMsg'),
  }

  const [ps,           setPs]          = useState(() => initPuzzleState(config))
  const [score,        setScore]       = useState(0)
  const [puzzleNumber, setPuzzleNum]   = useState(1)
  const [totalElapsed, setTotalElapsed] = useState(0)
  const [gameOver,     setGameOver]    = useState(false)
  const [playerName,   setPlayerName]  = useState('')
  const [scoreSaved,   setScoreSaved]  = useState(false)
  const [confirm,      setConfirm]     = useState(null)

  const { puzzle, selectedOps, activeSlot, submitted, correct, pointsEarned } = ps

  useEffect(() => {
    if (gameOver || ps.submitted) return
    const id = setInterval(() => {
      setTotalElapsed((t) => t + 1)
      setPs((prev) => ({ ...prev, puzzleElapsed: prev.puzzleElapsed + 1 }))
    }, 1000)
    return () => clearInterval(id)
  }, [gameOver, ps.submitted])

  // ── Quit confirmation ─────────────────────────────────────────────────────

  function handleConfirmQuit() {
    if (confirm === 'back')        onBack()
    if (confirm === 'changeLevel') onChangeLevel()
    setConfirm(null)
  }

  // ── Slot interaction ──────────────────────────────────────────────────────

  function handleSlotClick(index) {
    if (submitted) return
    setPs((prev) => {
      const updated = [...prev.selectedOps]
      if (updated[index]) updated[index] = null
      return { ...prev, selectedOps: updated, activeSlot: index }
    })
  }

  function handleOperatorSelect(op) {
    if (submitted) return
    setPs((prev) => {
      const updated    = [...prev.selectedOps]
      updated[prev.activeSlot] = op
      const nextEmpty  = updated.findIndex((o, i) => i > prev.activeSlot && o === null)
      const firstEmpty = updated.findIndex((o) => o === null)
      const nextSlot   = nextEmpty !== -1 ? nextEmpty : firstEmpty !== -1 ? firstEmpty : prev.activeSlot
      return { ...prev, selectedOps: updated, activeSlot: nextSlot }
    })
  }

  function handleClear() {
    if (submitted) return
    setPs((prev) => ({
      ...prev,
      selectedOps: Array(prev.puzzle.numbers.length - 1).fill(null),
      activeSlot:  0,
    }))
  }

  // ── Submit ────────────────────────────────────────────────────────────────

  function handleSubmit() {
    const result    = evaluate(puzzle.numbers, selectedOps)
    const isCorrect = equalToTarget(result, puzzle.target)
    const pts       = isCorrect ? BASE_SCORE + calcTimeBonus(ps.puzzleElapsed) : 0
    setScore((s) => s + pts)
    setPs((prev) => ({ ...prev, submitted: true, correct: isCorrect, pointsEarned: pts }))
    if (isCorrect) playSuccess()
    else           playFailure()
  }

  // ── Next puzzle / game over ───────────────────────────────────────────────

  function handleNext() {
    if (puzzleNumber >= TOTAL_PUZZLES) { playFanfare(); setGameOver(true); return }
    setPuzzleNum((n) => n + 1)
    setPs(initPuzzleState(config))
  }

  // ── Save score ────────────────────────────────────────────────────────────

  function handleSave() {
    if (!playerName.trim()) return
    saveScore({
      name:  playerName.trim(),
      score,
      mode:  modeKey,
      date:  new Date().toLocaleDateString(),
    })
    setScoreSaved(true)
  }

  function handlePlayAgain() {
    setScore(0); setPuzzleNum(1); setTotalElapsed(0)
    setGameOver(false); setScoreSaved(false); setPlayerName('')
    setPs(initPuzzleState(config))
  }

  // ── Game over screen ──────────────────────────────────────────────────────

  if (gameOver) {
    return (
      <div className={`screen-card ${styles.gameOverCard}`}>
        <div className={styles.trophy}>
          <img src={trophyIcon} alt="Trophy" width="80" height="80" />
        </div>
        <h2 className={styles.title}>{t('game.gameOver')}</h2>
        <p className={styles.mode}>{t('game.modeLabel').replace('{mode}', modeLabel)}</p>

        <div className={styles.scoreBox}>
          <span className={styles.scoreLabel}>{t('game.finalScore')}</span>
          <span className={styles.scoreValue}>{score}</span>
        </div>

        {!scoreSaved ? (
          <div className={styles.saveSection}>
            <p className={styles.savePrompt}>{t('game.savePrompt')}</p>
            <input
              className={styles.nameInput}
              type="text"
              placeholder={t('game.namePlaceholder')}
              maxLength={20}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
            <button className="btn btn-primary" onClick={handleSave} disabled={!playerName.trim()}>
              {t('game.saveScore')}
            </button>
          </div>
        ) : (
          <p className={styles.savedConfirm}>{t('game.scoreSaved')}</p>
        )}

        <div className={styles.gameOverActions}>
          <button className="btn btn-secondary" onClick={handlePlayAgain}>{t('game.playAgain')}</button>
          <button className="btn btn-ghost"     onClick={onLeaderboard}>{t('game.leaderboard')}</button>
          <button className="btn btn-ghost"     onClick={onBack}>{t('game.mainMenu')}</button>
        </div>
      </div>
    )
  }

  // ── Active game ───────────────────────────────────────────────────────────

  const allFilled = selectedOps.every((o) => o !== null)

  return (
    <>
      <div className={`screen-card ${styles.gameCard}`}>
        <div className={styles.header}>
          <button className="back-btn" onClick={() => setConfirm('back')}>{t('game.menuBtn')}</button>
          <button className={styles.modeBadge} onClick={() => setConfirm('changeLevel')}>
            {modeLabel} ✎
          </button>
        </div>

        <ScoreBoard
          score={score}
          puzzleNumber={puzzleNumber}
          totalPuzzles={TOTAL_PUZZLES}
          elapsed={totalElapsed}
        />

        <p className={styles.instruction}>{t('game.instruction')}</p>

        <EquationDisplay
          numbers={puzzle.numbers}
          selectedOps={selectedOps}
          activeSlot={activeSlot}
          onSlotClick={handleSlotClick}
          target={puzzle.target}
          submitted={submitted}
        />

        {!submitted && (
          <>
            <OperatorPicker
              allowedOperators={puzzle.allowedOperators}
              onSelect={handleOperatorSelect}
            />
            <div className={styles.actionRow}>
              <button className="btn btn-ghost"   onClick={handleClear}>{t('game.clear')}</button>
              <button className="btn btn-primary" onClick={handleSubmit} disabled={!allFilled}>{t('game.submit')}</button>
            </div>
          </>
        )}

        {submitted && (
          <FeedbackPanel
            correct={correct}
            correctOperators={puzzle.operators}
            playerOperators={selectedOps}
            numbers={puzzle.numbers}
            target={puzzle.target}
            pointsEarned={pointsEarned}
            onNext={handleNext}
            isLastPuzzle={puzzleNumber >= TOTAL_PUZZLES}
          />
        )}
      </div>

      {confirm && (
        <ConfirmModal
          message={CONFIRM_MESSAGES[confirm]}
          onConfirm={handleConfirmQuit}
          onCancel={() => setConfirm(null)}
        />
      )}
    </>
  )
}
