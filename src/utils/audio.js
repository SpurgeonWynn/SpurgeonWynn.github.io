// Web Audio API synthesizer for piano sounds
let audioCtx = null

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

// Note frequencies (Hz) for 2 octaves starting from Middle C
const NOTE_FREQUENCIES = {
  'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13,
  'E4': 329.63, 'F4': 349.23, 'F#4': 369.99, 'G4': 392.00,
  'G#4': 415.30, 'A4': 440.00, 'A#4': 466.16, 'B4': 493.88,
  'C5': 523.25, 'C#5': 554.37, 'D5': 587.33, 'D#5': 622.25,
  'E5': 659.25, 'F5': 698.46, 'F#5': 739.99, 'G5': 783.99,
  'G#5': 830.61, 'A5': 880.00, 'A#5': 932.33, 'B5': 987.77,
  'C6': 1046.50,
}

export function playNote(noteName, duration = 0.5) {
  const ctx = getAudioContext()
  const freq = NOTE_FREQUENCIES[noteName]
  if (!freq) return

  // Main oscillator - piano-like tone
  const osc = ctx.createOscillator()
  const gainNode = ctx.createGain()

  // Use triangle wave for a softer, more piano-like sound
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, ctx.currentTime)

  // Add a second harmonic for richness
  const osc2 = ctx.createOscillator()
  const gain2 = ctx.createGain()
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(freq * 2, ctx.currentTime)
  gain2.gain.setValueAtTime(0.15, ctx.currentTime)

  // Piano-like envelope: quick attack, gradual decay
  gainNode.gain.setValueAtTime(0, ctx.currentTime)
  gainNode.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.01)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)

  gain2.gain.setValueAtTime(0, ctx.currentTime)
  gain2.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.01)
  gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)

  osc.connect(gainNode)
  gainNode.connect(ctx.destination)
  osc2.connect(gain2)
  gain2.connect(ctx.destination)

  osc.start(ctx.currentTime)
  osc2.start(ctx.currentTime)
  osc.stop(ctx.currentTime + duration + 0.1)
  osc2.stop(ctx.currentTime + duration + 0.1)
}

export function playSuccessSound() {
  const ctx = getAudioContext()
  const notes = [523.25, 659.25, 783.99, 1046.50]
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12)
    gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.12)
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + i * 0.12 + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.12 + 0.4)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(ctx.currentTime + i * 0.12)
    osc.stop(ctx.currentTime + i * 0.12 + 0.5)
  })
}

export function playFailSound() {
  const ctx = getAudioContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(200, ctx.currentTime)
  osc.frequency.linearRampToValueAtTime(150, ctx.currentTime + 0.3)
  gain.gain.setValueAtTime(0.15, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(ctx.currentTime)
  osc.stop(ctx.currentTime + 0.4)
}

export { NOTE_FREQUENCIES }
