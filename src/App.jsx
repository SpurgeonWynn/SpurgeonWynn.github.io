import { useState } from 'react'
import LessonMode from './components/LessonMode'
import FreePlay from './components/FreePlay'
import ChallengeMode from './components/ChallengeMode'
import ProfileBar from './components/ProfileBar'
import { useProgress } from './hooks/useProgress'

const TABS = [
  { id: 'lessons', label: 'Lessons', emoji: '📚' },
  { id: 'freeplay', label: 'Free Play', emoji: '🎹' },
  { id: 'challenges', label: 'Games', emoji: '🎮' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('lessons')
  const { progress, completeLesson, addStars, updateHighScore, resetProgress } = useProgress()
  const [showReset, setShowReset] = useState(false)

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo-area">
          <h1 className="app-title">
            <span className="title-note">♪</span>
            Piano Star
            <span className="title-note">♪</span>
          </h1>
          <p className="app-subtitle">Learn Piano & Have Fun!</p>
        </div>
        <button
          className="settings-btn"
          onClick={() => setShowReset(!showReset)}
          title="Settings"
        >
          ⚙️
        </button>
      </header>

      <ProfileBar progress={progress} />

      {showReset && (
        <div className="reset-panel">
          <p>Want to start fresh?</p>
          <button className="btn btn-danger" onClick={() => { resetProgress(); setShowReset(false) }}>
            Reset All Progress
          </button>
          <button className="btn btn-secondary" onClick={() => setShowReset(false)}>Cancel</button>
        </div>
      )}

      <nav className="tab-bar">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-emoji">{tab.emoji}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {activeTab === 'lessons' && (
          <LessonMode progress={progress} onCompleteLesson={completeLesson} />
        )}
        {activeTab === 'freeplay' && <FreePlay />}
        {activeTab === 'challenges' && (
          <ChallengeMode onAddStars={addStars} onUpdateHighScore={updateHighScore} />
        )}
      </main>

      <footer className="app-footer">
        <p>Made with 💜 for future piano stars</p>
      </footer>
    </div>
  )
}
