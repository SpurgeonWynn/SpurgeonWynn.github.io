import { REWARDS } from '../data/challenges'

export default function ProfileBar({ progress }) {
  const currentReward = REWARDS.reduce((best, r) =>
    progress.totalStars >= r.stars ? r : best
  , REWARDS[0])

  const nextReward = REWARDS.find(r => r.stars > progress.totalStars)

  return (
    <div className="profile-bar">
      <div className="profile-stats">
        <div className="stat">
          <span className="stat-value">⭐ {progress.totalStars}</span>
          <span className="stat-label">Stars</span>
        </div>
        <div className="stat">
          <span className="stat-value">📚 {progress.completedLessons.length}</span>
          <span className="stat-label">Lessons</span>
        </div>
        <div className="stat">
          <span className="stat-value">🔥 {progress.streakDays}</span>
          <span className="stat-label">Streak</span>
        </div>
        <div className="stat">
          <span className="stat-value">🏆 {progress.challengeHighScore}</span>
          <span className="stat-label">High Score</span>
        </div>
      </div>
      {progress.totalStars >= REWARDS[0].stars && (
        <div className="current-title">
          {currentReward.emoji} {currentReward.title}
          {nextReward && (
            <span className="next-title"> — {nextReward.stars - progress.totalStars} stars to {nextReward.title}!</span>
          )}
        </div>
      )}
    </div>
  )
}
