import { useState } from 'react'
import { LangProvider, useLang } from './i18n/LangContext.jsx'
import StartScreen     from './components/StartScreen.jsx'
import LevelSelect     from './components/LevelSelect.jsx'
import CustomGameSetup from './components/CustomGameSetup.jsx'
import GameBoard       from './components/GameBoard.jsx'
import Leaderboard     from './components/Leaderboard.jsx'

function AppContent() {
  const { lang } = useLang()
  const [screen,     setScreen]     = useState('start')
  const [gameConfig, setGameConfig] = useState(null)

  function handleLevelSelect(level) {
    if (level === 'custom') {
      setScreen('customSetup')
    } else {
      setGameConfig(level)
      setScreen('game')
    }
  }

  function handleCustomStart(config) {
    setGameConfig(config)
    setScreen('game')
  }

  return (
    <div className="app" dir={lang === 'he' ? 'rtl' : 'ltr'}>
      {screen === 'start' && (
        <StartScreen
          onPlay={() => setScreen('levelSelect')}
          onLeaderboard={() => setScreen('leaderboard')}
        />
      )}

      {screen === 'levelSelect' && (
        <LevelSelect
          onSelect={handleLevelSelect}
          onBack={() => setScreen('start')}
        />
      )}

      {screen === 'customSetup' && (
        <CustomGameSetup
          onStart={handleCustomStart}
          onBack={() => setScreen('levelSelect')}
        />
      )}

      {screen === 'game' && (
        <GameBoard
          key={JSON.stringify(gameConfig)}
          config={gameConfig}
          onBack={() => setScreen('start')}
          onChangeLevel={() => setScreen('levelSelect')}
          onLeaderboard={() => setScreen('leaderboard')}
        />
      )}

      {screen === 'leaderboard' && (
        <Leaderboard onBack={() => setScreen('start')} />
      )}
    </div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <AppContent />
    </LangProvider>
  )
}
