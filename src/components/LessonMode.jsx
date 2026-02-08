import { useState, useCallback } from 'react'
import Piano from './Piano'
import lessons, { CATEGORIES } from '../data/lessons'
import { playSuccessSound } from '../utils/audio'

function LessonCard({ lesson, isCompleted, isLocked, isCurrent, onClick }) {
  return (
    <button
      className={`lesson-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''} ${isCurrent ? 'current' : ''}`}
      onClick={onClick}
      disabled={isLocked}
    >
      <span className="lesson-emoji">{lesson.emoji}</span>
      <div className="lesson-info">
        <h3>{lesson.title}</h3>
        <p>{lesson.description}</p>
      </div>
      {isCompleted && <span className="lesson-check">✅</span>}
      {isLocked && <span className="lesson-lock">🔒</span>}
      {isCurrent && !isCompleted && <span className="lesson-arrow">👉</span>}
    </button>
  )
}

function LessonPlayer({ lesson, onComplete, onBack }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [sequenceIndex, setSequenceIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [sparkles, setSparkles] = useState([])

  const step = lesson.steps[stepIndex]

  const addSparkle = useCallback(() => {
    const id = Date.now()
    const sparkle = {
      id,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 10,
      size: Math.random() * 20 + 10,
    }
    setSparkles(prev => [...prev, sparkle])
    setTimeout(() => setSparkles(prev => prev.filter(s => s.id !== id)), 1000)
  }, [])

  const handleNotePlay = useCallback((note) => {
    if (isComplete) return

    if (step.type === 'single') {
      if (note === step.notes[0]) {
        setFeedback('Amazing! ✨')
        setCorrectCount(c => c + 1)
        addSparkle()
        setTimeout(() => {
          if (stepIndex + 1 < lesson.steps.length) {
            setStepIndex(stepIndex + 1)
            setSequenceIndex(0)
            setFeedback('')
          } else {
            setIsComplete(true)
            playSuccessSound()
          }
        }, 600)
      } else {
        setFeedback('Try again! Look for the glowing key 💜')
      }
    } else if (step.type === 'sequence') {
      if (note === step.notes[sequenceIndex]) {
        setCorrectCount(c => c + 1)
        addSparkle()
        if (sequenceIndex + 1 < step.notes.length) {
          setSequenceIndex(sequenceIndex + 1)
          setFeedback(`${sequenceIndex + 1}/${step.notes.length} - Keep going! 🔥`)
        } else {
          setFeedback('Perfect sequence! ⭐')
          setTimeout(() => {
            if (stepIndex + 1 < lesson.steps.length) {
              setStepIndex(stepIndex + 1)
              setSequenceIndex(0)
              setFeedback('')
            } else {
              setIsComplete(true)
              playSuccessSound()
            }
          }, 800)
        }
      } else {
        setSequenceIndex(0)
        setFeedback('Oops! Let\'s start this sequence over 💪')
      }
    }
  }, [step, stepIndex, sequenceIndex, isComplete, lesson.steps, addSparkle])

  const currentHighlight = step
    ? step.type === 'sequence'
      ? [step.notes[sequenceIndex]]
      : step.notes
    : []

  if (isComplete) {
    return (
      <div className="lesson-complete">
        <div className="celebration">
          <div className="big-emoji">🎉</div>
          <h2>You Did It!</h2>
          <p>You completed <strong>{lesson.title}</strong>!</p>
          <div className="stars-earned">
            <span>⭐</span><span>⭐</span><span>⭐</span>
          </div>
          <p className="score-text">You hit {correctCount} correct notes!</p>
          <div className="lesson-complete-buttons">
            <button className="btn btn-secondary" onClick={onBack}>Back to Lessons</button>
            <button className="btn btn-primary" onClick={() => onComplete(lesson.id)}>
              Collect Stars & Continue
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="lesson-player">
      <div className="lesson-header">
        <button className="btn btn-back" onClick={onBack}>← Back</button>
        <div className="lesson-title-area">
          <h2>{lesson.emoji} {lesson.title}</h2>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((stepIndex) / lesson.steps.length) * 100}%` }}
            />
          </div>
          <span className="step-count">Step {stepIndex + 1} of {lesson.steps.length}</span>
        </div>
      </div>

      <div className="instruction-bubble">
        <p>{step.instruction}</p>
        {step.type === 'sequence' && (
          <div className="sequence-dots">
            {step.notes.map((n, i) => (
              <span key={i} className={`seq-dot ${i < sequenceIndex ? 'done' : i === sequenceIndex ? 'current' : ''}`}>
                {n.replace(/\d/, '')}
              </span>
            ))}
          </div>
        )}
      </div>

      {feedback && (
        <div className={`feedback ${feedback.includes('Try') || feedback.includes('Oops') ? 'feedback-wrong' : 'feedback-right'}`}>
          {feedback}
        </div>
      )}

      <Piano
        onNotePlay={handleNotePlay}
        highlightKeys={currentHighlight}
        compact={true}
        showLabels={true}
      />

      {sparkles.map(s => (
        <div
          key={s.id}
          className="sparkle"
          style={{ left: `${s.x}%`, top: `${s.y}%`, fontSize: `${s.size}px` }}
        >
          ✨
        </div>
      ))}
    </div>
  )
}

export default function LessonMode({ progress, onCompleteLesson }) {
  const [selectedLesson, setSelectedLesson] = useState(null)

  if (selectedLesson) {
    const lesson = lessons.find(l => l.id === selectedLesson)
    return (
      <LessonPlayer
        lesson={lesson}
        onComplete={(id) => {
          onCompleteLesson(id)
          setSelectedLesson(null)
        }}
        onBack={() => setSelectedLesson(null)}
      />
    )
  }

  return (
    <div className="lesson-mode">
      <h2 className="section-title">Your Piano Journey 🎹</h2>

      {CATEGORIES.map(cat => {
        const catLessons = lessons.filter(l => l.category === cat)
        if (catLessons.length === 0) return null
        return (
          <div key={cat} className="lesson-category">
            <h3 className="category-title">{cat}</h3>
            <div className="lesson-list">
              {catLessons.map(lesson => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  isCompleted={progress.completedLessons.includes(lesson.id)}
                  isLocked={lesson.id > progress.currentLesson}
                  isCurrent={lesson.id === progress.currentLesson}
                  onClick={() => setSelectedLesson(lesson.id)}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
