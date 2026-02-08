import { useState, useEffect, useCallback } from 'react'
import { playNote } from '../utils/audio'

const KEYS = [
  { note: 'C4', label: 'C', type: 'white' },
  { note: 'C#4', label: 'C#', type: 'black' },
  { note: 'D4', label: 'D', type: 'white' },
  { note: 'D#4', label: 'D#', type: 'black' },
  { note: 'E4', label: 'E', type: 'white' },
  { note: 'F4', label: 'F', type: 'white' },
  { note: 'F#4', label: 'F#', type: 'black' },
  { note: 'G4', label: 'G', type: 'white' },
  { note: 'G#4', label: 'G#', type: 'black' },
  { note: 'A4', label: 'A', type: 'white' },
  { note: 'A#4', label: 'A#', type: 'black' },
  { note: 'B4', label: 'B', type: 'white' },
  { note: 'C5', label: 'C', type: 'white' },
  { note: 'C#5', label: 'C#', type: 'black' },
  { note: 'D5', label: 'D', type: 'white' },
  { note: 'D#5', label: 'D#', type: 'black' },
  { note: 'E5', label: 'E', type: 'white' },
  { note: 'F5', label: 'F', type: 'white' },
  { note: 'F#5', label: 'F#', type: 'black' },
  { note: 'G5', label: 'G', type: 'white' },
  { note: 'G#5', label: 'G#', type: 'black' },
  { note: 'A5', label: 'A', type: 'white' },
  { note: 'A#5', label: 'A#', type: 'black' },
  { note: 'B5', label: 'B', type: 'white' },
  { note: 'C6', label: 'C', type: 'white' },
]

// Keyboard mapping for computer keys
const KEY_MAP = {
  'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4',
  'f': 'F4', 't': 'F#4', 'g': 'G4', 'y': 'G#4', 'h': 'A4',
  'u': 'A#4', 'j': 'B4', 'k': 'C5', 'o': 'C#5', 'l': 'D5',
  'p': 'D#5', ';': 'E5',
}

export default function Piano({ onNotePlay, highlightKeys = [], showLabels = true, compact = false }) {
  const [activeKeys, setActiveKeys] = useState(new Set())

  const handleKeyPress = useCallback((note) => {
    playNote(note)
    setActiveKeys(prev => new Set([...prev, note]))
    if (onNotePlay) onNotePlay(note)
    setTimeout(() => {
      setActiveKeys(prev => {
        const next = new Set(prev)
        next.delete(note)
        return next
      })
    }, 200)
  }, [onNotePlay])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.repeat) return
      const note = KEY_MAP[e.key.toLowerCase()]
      if (note) handleKeyPress(note)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyPress])

  const keysToRender = compact ? KEYS.slice(0, 13) : KEYS
  const whiteKeys = keysToRender.filter(k => k.type === 'white')
  const whiteKeyWidth = compact ? 100 / whiteKeys.length : 100 / whiteKeys.length

  // Calculate positions
  let whiteIndex = 0
  const keyPositions = keysToRender.map(key => {
    if (key.type === 'white') {
      const pos = { ...key, left: whiteIndex * whiteKeyWidth }
      whiteIndex++
      return pos
    } else {
      return { ...key, left: (whiteIndex - 1) * whiteKeyWidth + whiteKeyWidth * 0.65 }
    }
  })

  return (
    <div className="piano-container">
      <div className="piano" style={{ position: 'relative', height: compact ? '160px' : '220px' }}>
        {/* White keys first (behind) */}
        {keyPositions.filter(k => k.type === 'white').map(key => {
          const isActive = activeKeys.has(key.note)
          const isHighlighted = highlightKeys.includes(key.note)
          return (
            <button
              key={key.note}
              className={`piano-key white-key ${isActive ? 'active' : ''} ${isHighlighted ? 'highlighted' : ''}`}
              style={{
                left: `${key.left}%`,
                width: `${whiteKeyWidth}%`,
              }}
              onPointerDown={() => handleKeyPress(key.note)}
            >
              {showLabels && <span className="key-label">{key.label}</span>}
              {isHighlighted && <span className="key-dot" />}
            </button>
          )
        })}
        {/* Black keys on top */}
        {keyPositions.filter(k => k.type === 'black').map(key => {
          const isActive = activeKeys.has(key.note)
          const isHighlighted = highlightKeys.includes(key.note)
          return (
            <button
              key={key.note}
              className={`piano-key black-key ${isActive ? 'active' : ''} ${isHighlighted ? 'highlighted' : ''}`}
              style={{
                left: `${key.left}%`,
                width: `${whiteKeyWidth * 0.6}%`,
              }}
              onPointerDown={() => handleKeyPress(key.note)}
            >
              {isHighlighted && <span className="key-dot black-dot" />}
            </button>
          )
        })}
      </div>
      <div className="keyboard-hint">
        Use keyboard: A S D F G H J K = white keys, W E T Y U = black keys
      </div>
    </div>
  )
}
