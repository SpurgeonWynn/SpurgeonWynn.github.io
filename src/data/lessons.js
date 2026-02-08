// Progressive lesson system for learning piano
// Each level builds on the previous one

const lessons = [
  // LEVEL 1: Meet the White Keys (Right Hand)
  {
    id: 1,
    title: "Meet Middle C!",
    emoji: "🌟",
    description: "Let's find Middle C - it's the most important note on the piano!",
    category: "Beginner",
    highlightKeys: ['C4'],
    steps: [
      { instruction: "Find and press Middle C!", notes: ['C4'], type: 'single' },
      { instruction: "Press C again - you're a natural!", notes: ['C4'], type: 'single' },
      { instruction: "One more time! C is your best friend!", notes: ['C4'], type: 'single' },
    ]
  },
  {
    id: 2,
    title: "C, D, E - Easy as 1, 2, 3!",
    emoji: "✨",
    description: "Learn three notes that go up like steps!",
    category: "Beginner",
    highlightKeys: ['C4', 'D4', 'E4'],
    steps: [
      { instruction: "Press C", notes: ['C4'], type: 'single' },
      { instruction: "Now press D - the next white key!", notes: ['D4'], type: 'single' },
      { instruction: "Now press E!", notes: ['E4'], type: 'single' },
      { instruction: "Now play C, D, E in order!", notes: ['C4', 'D4', 'E4'], type: 'sequence' },
      { instruction: "Now backwards! E, D, C!", notes: ['E4', 'D4', 'C4'], type: 'sequence' },
    ]
  },
  {
    id: 3,
    title: "Five Finger Friends",
    emoji: "🖐️",
    description: "C D E F G - Use all five fingers of your right hand!",
    category: "Beginner",
    highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
    steps: [
      { instruction: "Play C with your thumb (finger 1)", notes: ['C4'], type: 'single' },
      { instruction: "Play D with finger 2", notes: ['D4'], type: 'single' },
      { instruction: "Play E with finger 3", notes: ['E4'], type: 'single' },
      { instruction: "Play F with finger 4", notes: ['F4'], type: 'single' },
      { instruction: "Play G with finger 5 (pinky!)", notes: ['G4'], type: 'single' },
      { instruction: "Now play all five: C D E F G!", notes: ['C4', 'D4', 'E4', 'F4', 'G4'], type: 'sequence' },
      { instruction: "And back down: G F E D C!", notes: ['G4', 'F4', 'E4', 'D4', 'C4'], type: 'sequence' },
    ]
  },
  {
    id: 4,
    title: "Hot Cross Buns",
    emoji: "🎵",
    description: "Your first real song! Only 3 notes!",
    category: "First Songs",
    highlightKeys: ['C4', 'D4', 'E4'],
    steps: [
      { instruction: "E...", notes: ['E4'], type: 'single' },
      { instruction: "D...", notes: ['D4'], type: 'single' },
      { instruction: "C...", notes: ['C4'], type: 'single' },
      { instruction: "Now the whole first line: E D C", notes: ['E4', 'D4', 'C4'], type: 'sequence' },
      { instruction: "E D C again!", notes: ['E4', 'D4', 'C4'], type: 'sequence' },
      { instruction: "Now the fast part: C C D D", notes: ['C4', 'C4', 'D4', 'D4'], type: 'sequence' },
      { instruction: "Finish it: E D C", notes: ['E4', 'D4', 'C4'], type: 'sequence' },
    ]
  },
  {
    id: 5,
    title: "Mary Had a Little Lamb",
    emoji: "🐑",
    description: "A classic! You'll amaze your friends!",
    category: "First Songs",
    highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
    steps: [
      { instruction: "E D C D", notes: ['E4', 'D4', 'C4', 'D4'], type: 'sequence' },
      { instruction: "E E E", notes: ['E4', 'E4', 'E4'], type: 'sequence' },
      { instruction: "D D D", notes: ['D4', 'D4', 'D4'], type: 'sequence' },
      { instruction: "E G G", notes: ['E4', 'G4', 'G4'], type: 'sequence' },
      { instruction: "Now the whole thing! E D C D E E E", notes: ['E4', 'D4', 'C4', 'D4', 'E4', 'E4', 'E4'], type: 'sequence' },
      { instruction: "D D D E D C", notes: ['D4', 'D4', 'D4', 'E4', 'D4', 'C4'], type: 'sequence' },
    ]
  },
  {
    id: 6,
    title: "Meet the Higher Notes!",
    emoji: "🚀",
    description: "A B C - Climb up above G!",
    category: "Growing",
    highlightKeys: ['A4', 'B4', 'C5'],
    steps: [
      { instruction: "Find A - it's after G!", notes: ['A4'], type: 'single' },
      { instruction: "Now B!", notes: ['B4'], type: 'single' },
      { instruction: "And High C!", notes: ['C5'], type: 'single' },
      { instruction: "Play them in order: A B C", notes: ['A4', 'B4', 'C5'], type: 'sequence' },
      { instruction: "Now the full scale! C D E F G A B C", notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'], type: 'sequence' },
    ]
  },
  {
    id: 7,
    title: "Twinkle Twinkle Little Star",
    emoji: "⭐",
    description: "The most famous kids' song ever! You can do this!",
    category: "Growing",
    highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'],
    steps: [
      { instruction: "C C G G", notes: ['C4', 'C4', 'G4', 'G4'], type: 'sequence' },
      { instruction: "A A G", notes: ['A4', 'A4', 'G4'], type: 'sequence' },
      { instruction: "F F E E", notes: ['F4', 'F4', 'E4', 'E4'], type: 'sequence' },
      { instruction: "D D C", notes: ['D4', 'D4', 'C4'], type: 'sequence' },
      { instruction: "Now put it together! C C G G A A G", notes: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4'], type: 'sequence' },
      { instruction: "F F E E D D C", notes: ['F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4'], type: 'sequence' },
    ]
  },
  {
    id: 8,
    title: "Ode to Joy",
    emoji: "🎶",
    description: "Beethoven wrote this! Now YOU play it!",
    category: "Growing",
    highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
    steps: [
      { instruction: "E E F G", notes: ['E4', 'E4', 'F4', 'G4'], type: 'sequence' },
      { instruction: "G F E D", notes: ['G4', 'F4', 'E4', 'D4'], type: 'sequence' },
      { instruction: "C C D E", notes: ['C4', 'C4', 'D4', 'E4'], type: 'sequence' },
      { instruction: "E D D", notes: ['E4', 'D4', 'D4'], type: 'sequence' },
      { instruction: "Full first half: E E F G G F E D", notes: ['E4', 'E4', 'F4', 'G4', 'G4', 'F4', 'E4', 'D4'], type: 'sequence' },
      { instruction: "Full second half: C C D E E D D", notes: ['C4', 'C4', 'D4', 'E4', 'E4', 'D4', 'D4'], type: 'sequence' },
    ]
  },
  {
    id: 9,
    title: "Sharps & Flats - The Black Keys!",
    emoji: "🖤",
    description: "Time to explore the mysterious black keys!",
    category: "Intermediate",
    highlightKeys: ['C#4', 'D#4', 'F#4', 'G#4', 'A#4'],
    steps: [
      { instruction: "Press C# - the black key right after C!", notes: ['C#4'], type: 'single' },
      { instruction: "Press D#!", notes: ['D#4'], type: 'single' },
      { instruction: "Press F#!", notes: ['F#4'], type: 'single' },
      { instruction: "Press G#!", notes: ['G#4'], type: 'single' },
      { instruction: "Press A#!", notes: ['A#4'], type: 'single' },
      { instruction: "Play all black keys: C# D# F# G# A#", notes: ['C#4', 'D#4', 'F#4', 'G#4', 'A#4'], type: 'sequence' },
    ]
  },
  {
    id: 10,
    title: "Jingle Bells",
    emoji: "🔔",
    description: "A holiday classic that's super fun to play!",
    category: "Intermediate",
    highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
    steps: [
      { instruction: "E E E", notes: ['E4', 'E4', 'E4'], type: 'sequence' },
      { instruction: "E E E", notes: ['E4', 'E4', 'E4'], type: 'sequence' },
      { instruction: "E G C D E", notes: ['E4', 'G4', 'C4', 'D4', 'E4'], type: 'sequence' },
      { instruction: "F F F F", notes: ['F4', 'F4', 'F4', 'F4'], type: 'sequence' },
      { instruction: "F E E E", notes: ['F4', 'E4', 'E4', 'E4'], type: 'sequence' },
      { instruction: "E D D E D G", notes: ['E4', 'D4', 'D4', 'E4', 'D4', 'G4'], type: 'sequence' },
    ]
  },
  {
    id: 11,
    title: "The Scale Master",
    emoji: "🏆",
    description: "Play the C Major scale up AND down like a pro!",
    category: "Intermediate",
    highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    steps: [
      { instruction: "Up we go! C D E F", notes: ['C4', 'D4', 'E4', 'F4'], type: 'sequence' },
      { instruction: "Keep going! G A B C", notes: ['G4', 'A4', 'B4', 'C5'], type: 'sequence' },
      { instruction: "Now DOWN! C B A G", notes: ['C5', 'B4', 'A4', 'G4'], type: 'sequence' },
      { instruction: "F E D C!", notes: ['F4', 'E4', 'D4', 'C4'], type: 'sequence' },
      { instruction: "Full scale UP: C D E F G A B C", notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'], type: 'sequence' },
      { instruction: "Full scale DOWN: C B A G F E D C", notes: ['C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'], type: 'sequence' },
    ]
  },
  {
    id: 12,
    title: "Happy Birthday!",
    emoji: "🎂",
    description: "Play this at every birthday party!",
    category: "Star Player",
    highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    steps: [
      { instruction: "G G A G C", notes: ['G4', 'G4', 'A4', 'G4', 'C5'], type: 'sequence' },
      { instruction: "B...", notes: ['B4'], type: 'single' },
      { instruction: "G G A G D", notes: ['G4', 'G4', 'A4', 'G4', 'D4'], type: 'sequence' },
      { instruction: "C...", notes: ['C5'], type: 'single' },
      { instruction: "Line 1: G G A G C B", notes: ['G4', 'G4', 'A4', 'G4', 'C5', 'B4'], type: 'sequence' },
      { instruction: "Line 2: G G A G D C", notes: ['G4', 'G4', 'A4', 'G4', 'D4', 'C4'], type: 'sequence' },
    ]
  },
]

export default lessons

export const CATEGORIES = ['Beginner', 'First Songs', 'Growing', 'Intermediate', 'Star Player']
