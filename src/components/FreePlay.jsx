import Piano from './Piano'

export default function FreePlay() {
  return (
    <div className="free-play">
      <h2 className="section-title">Free Play Mode 🎹</h2>
      <p className="free-play-subtitle">Play whatever you want! Experiment and have fun!</p>
      <Piano showLabels={true} />
    </div>
  )
}
