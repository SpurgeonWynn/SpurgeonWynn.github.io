import { useState, useEffect } from 'react'

const STORAGE_KEY = 'piano-star-progress'

const defaultProgress = {
  completedLessons: [],
  currentLesson: 1,
  totalStars: 0,
  challengeHighScore: 0,
  streakDays: 0,
  lastPlayDate: null,
}

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        return { ...defaultProgress, ...JSON.parse(saved) }
      }
    } catch (e) { /* ignore */ }
    return defaultProgress
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const completeLesson = (lessonId) => {
    setProgress(prev => {
      const alreadyDone = prev.completedLessons.includes(lessonId)
      const today = new Date().toDateString()
      const wasYesterday = prev.lastPlayDate &&
        (new Date(today) - new Date(prev.lastPlayDate)) / 86400000 <= 1

      return {
        ...prev,
        completedLessons: alreadyDone
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
        currentLesson: Math.max(prev.currentLesson, lessonId + 1),
        totalStars: prev.totalStars + (alreadyDone ? 1 : 3),
        streakDays: wasYesterday || prev.lastPlayDate === today
          ? (prev.lastPlayDate === today ? prev.streakDays : prev.streakDays + 1)
          : 1,
        lastPlayDate: today,
      }
    })
  }

  const addStars = (count) => {
    setProgress(prev => ({
      ...prev,
      totalStars: prev.totalStars + count,
    }))
  }

  const updateHighScore = (score) => {
    setProgress(prev => ({
      ...prev,
      challengeHighScore: Math.max(prev.challengeHighScore, score),
    }))
  }

  const resetProgress = () => {
    setProgress(defaultProgress)
  }

  return { progress, completeLesson, addStars, updateHighScore, resetProgress }
}
