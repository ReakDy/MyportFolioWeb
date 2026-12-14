export default function WalkingRobot() {
  return (
    <div className="hero-robot-walker" aria-hidden="true">
      <div className="hero-robot-shadow" />
      <div className="hero-robot">
        <div className="hero-robot-antenna" />
        <div className="hero-robot-head">
          <span className="hero-robot-eye" />
          <span className="hero-robot-eye" />
          <span className="hero-robot-mouth" />
        </div>
        <div className="hero-robot-torso">
          <span className="hero-robot-core" />
        </div>
        <div className="hero-robot-arm hero-robot-arm-left" />
        <div className="hero-robot-arm hero-robot-arm-right" />
        <div className="hero-robot-leg hero-robot-leg-left">
          <span className="hero-robot-foot" />
        </div>
        <div className="hero-robot-leg hero-robot-leg-right">
          <span className="hero-robot-foot" />
        </div>
      </div>
    </div>
  )
}
