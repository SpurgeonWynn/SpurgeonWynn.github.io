// Fun challenge/game modes

export const NOTE_NAMES = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']
export const NOTE_DISPLAY = {
  'C4': 'C', 'D4': 'D', 'E4': 'E', 'F4': 'F',
  'G4': 'G', 'A4': 'A', 'B4': 'B', 'C5': 'C'
}

export function generateNoteQuiz(difficulty = 1) {
  const pool = NOTE_NAMES.slice(0, Math.min(3 + difficulty * 2, NOTE_NAMES.length))
  const note = pool[Math.floor(Math.random() * pool.length)]
  return note
}

export function generateSequenceChallenge(difficulty = 1) {
  const pool = NOTE_NAMES.slice(0, Math.min(3 + difficulty * 2, NOTE_NAMES.length))
  const length = Math.min(2 + difficulty, 6)
  const sequence = []
  for (let i = 0; i < length; i++) {
    sequence.push(pool[Math.floor(Math.random() * pool.length)])
  }
  return sequence
}

export const REWARDS = [
  { stars: 5, title: "Music Explorer", emoji: "🎵" },
  { stars: 15, title: "Note Ninja", emoji: "🥷" },
  { stars: 30, title: "Melody Maker", emoji: "🎶" },
  { stars: 50, title: "Rhythm Queen", emoji: "👑" },
  { stars: 75, title: "Piano Princess", emoji: "👸" },
  { stars: 100, title: "Concert Star", emoji: "🌟" },
  { stars: 150, title: "Music Legend", emoji: "🏆" },
]
