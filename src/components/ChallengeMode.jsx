import { useState, useCallback, useEffect, useRef } from 'react'
import Piano from './Piano'
import { generateNoteQuiz, generateSequenceChallenge } from '../data/challenges'
import { playSuccessSound, playFailSound, playNote } from '../utils/audio'

function NoteChallenge({ onScore, onEnd }) {
  const [targetNote, setTargetNote] = useState(() => generateNoteQuiz(1))
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [feedback, setFeedback] = useState('')
  const [difficulty, setDifficulty] = useState(1)
  const timerRef = useRef(null)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          onEnd(score)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [])

  const handleNote = useCallback((note) => {
    if (timeLeft <= 0) return

    if (note === targetNote) {
      const points = 10 + streak * 5
      setScore(prev => {
        const newScore = prev + points
        onScore(points)
        return newScore
      })
      setStreak(prev => prev + 1)
      setFeedback(`+${points} 🔥`)

      if (streak > 0 && streak % 5 === 0) {
        setDifficulty(d => Math.min(d + 1, 4))
      }

      setTargetNote(generateNoteQuiz(difficulty))
      setTimeout(() => setFeedback(''), 500)
    } else {
      setStreak(0)
      setFeedback('Miss! 💨')
      playFailSound()
      setTimeout(() => setFeedback(''), 500)
    }
  }, [targetNote, streak, difficulty, timeLeft, onScore])

  if (timeLeft <= 0) {
    return (
      <div className="challenge-result">
        <div className="big-emoji">🏆</div>
        <h2>Time's Up!</h2>
        <p className="final-score">Score: {score}</p>
        <p>Best streak: {streak} notes!</p>
        <button className="btn btn-primary" onClick={() => onEnd(score)}>Done</button>
      </div>
    )
  }

  return (
    <div className="note-challenge">
      <div className="challenge-hud">
        <div className="hud-item">
          <span className="hud-label">Score</span>
          <span className="hud-value">{score}</span>
        </div>
        <div className="hud-item">
          <span className="hud-label">Streak</span>
          <span className="hud-value">{streak} 🔥</span>
        </div>
        <div className={`hud-item ${timeLeft <= 10 ? 'time-warning' : ''}`}>
          <span className="hud-label">Time</span>
          <span className="hud-value">{timeLeft}s</span>
        </div>
      </div>

      <div className="challenge-target">
        <p>Find and play this note:</p>
        <div className="target-note">{targetNote.replace(/\d/, '')}</div>
      </div>

      {feedback && <div className="challenge-feedback">{feedback}</div>}

      <Piano onNotePlay={handleNote} highlightKeys={[]} compact={true} showLabels={false} />
    </div>
  )
}

function SimonSays({ onScore, onEnd }) {
  const [sequence, setSequence] = useState([])
  const [playerIndex, setPlayerIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [round, setRound] = useState(0)
  const [gameState, setGameState] = useState('watching')
  const [feedback, setFeedback] = useState('')
  const [score, setScore] = useState(0)

  const startRound = useCallback((prevSequence = []) => {
    const notes = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']
    const newNote = notes[Math.floor(Math.random() * notes.length)]
    const newSequence = [...prevSequence, newNote]
    setSequence(newSequence)
    setPlayerIndex(0)
    setGameState('watching')
    setFeedback('Watch and listen...')

    // Play the sequence
    newSequence.forEach((note, i) => {
      setTimeout(() => {
        playNote(note, 0.4)
      }, (i + 1) * 600)
    })

    setTimeout(() => {
      setGameState('playing')
      setFeedback('Your turn! Repeat the sequence!')
    }, (newSequence.length + 1) * 600)
  }, [])

  useEffect(() => {
    startRound()
  }, [])

  const handleNote = useCallback((note) => {
    if (gameState !== 'playing') return

    if (note === sequence[playerIndex]) {
      if (playerIndex + 1 === sequence.length) {
        const points = sequence.length * 10
        setScore(prev => prev + points)
        onScore(points)
        setRound(r => r + 1)
        setFeedback(`Round ${round + 1} complete! ⭐`)
        playSuccessSound()
        setTimeout(() => startRound(sequence), 1500)
      } else {
        setPlayerIndex(playerIndex + 1)
        setFeedback(`${playerIndex + 1}/${sequence.length} ✨`)
      }
    } else {
      playFailSound()
      setGameState('over')
      setFeedback('Game Over!')
    }
  }, [gameState, sequence, playerIndex, round, onScore, startRound])

  if (gameState === 'over') {
    return (
      <div className="challenge-result">
        <div className="big-emoji">🎮</div>
        <h2>Game Over!</h2>
        <p className="final-score">Score: {score}</p>
        <p>You made it to round {round + 1}!</p>
        <p>Remembered {sequence.length - 1} notes in a row!</p>
        <button className="btn btn-primary" onClick={() => onEnd(score)}>Done</button>
      </div>
    )
  }

  return (
    <div className="simon-challenge">
      <div className="challenge-hud">
        <div className="hud-item">
          <span className="hud-label">Score</span>
          <span className="hud-value">{score}</span>
        </div>
        <div className="hud-item">
          <span className="hud-label">Round</span>
          <span className="hud-value">{round + 1}</span>
        </div>
        <div className="hud-item">
          <span className="hud-label">Notes</span>
          <span className="hud-value">{sequence.length}</span>
        </div>
      </div>

      <div className="challenge-target">
        <p>{feedback}</p>
        {gameState === 'playing' && (
          <div className="sequence-progress">
            {sequence.map((_, i) => (
              <span key={i} className={`seq-pip ${i < playerIndex ? 'done' : i === playerIndex ? 'current' : ''}`} />
            ))}
          </div>
        )}
      </div>

      <Piano
        onNotePlay={handleNote}
        highlightKeys={[]}
        compact={true}
        showLabels={gameState === 'playing'}
      />
    </div>
  )
}

export default function ChallengeMode({ onAddStars, onUpdateHighScore }) {
  const [activeGame, setActiveGame] = useState(null)
  const [totalEarned, setTotalEarned] = useState(0)

  const handleScore = (points) => {
    setTotalEarned(prev => prev + points)
  }

  const handleEnd = (finalScore) => {
    const stars = Math.floor(finalScore / 20)
    if (stars > 0) onAddStars(stars)
    onUpdateHighScore(finalScore)
    setActiveGame(null)
    setTotalEarned(0)
  }

  if (activeGame === 'notes') {
    return (
      <div className="challenge-mode">
        <button className="btn btn-back" onClick={() => setActiveGame(null)}>← Back</button>
        <NoteChallenge onScore={handleScore} onEnd={handleEnd} />
      </div>
    )
  }

  if (activeGame === 'simon') {
    return (
      <div className="challenge-mode">
        <button className="btn btn-back" onClick={() => setActiveGame(null)}>← Back</button>
        <SimonSays onScore={handleScore} onEnd={handleEnd} />
      </div>
    )
  }

  return (
    <div className="challenge-mode">
      <h2 className="section-title">Challenges & Games 🎮</h2>
      <div className="game-cards">
        <button className="game-card" onClick={() => setActiveGame('notes')}>
          <div className="game-card-emoji">🎯</div>
          <h3>Note Blitz</h3>
          <p>Find the notes as fast as you can! 30 seconds on the clock!</p>
          <span className="game-card-tag">Speed</span>
        </button>
        <button className="game-card" onClick={() => setActiveGame('simon')}>
          <div className="game-card-emoji">🧠</div>
          <h3>Simon Says</h3>
          <p>Listen to the melody and play it back! How long can you go?</p>
          <span className="game-card-tag">Memory</span>
        </button>
      </div>
    </div>
  )
}
