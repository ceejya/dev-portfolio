export function GeometricCube() {
  return (
    <div className="cube-stage" aria-hidden="true">
      <div className="cube-orbit cube-orbit--one" />
      <div className="cube-orbit cube-orbit--two" />
      <div className="cube-shadow" />
      <div className="cube-space">
        <div className="cube">
          <div className="cube-face cube-face--front" />
          <div className="cube-face cube-face--back" />
          <div className="cube-face cube-face--right" />
          <div className="cube-face cube-face--left" />
          <div className="cube-face cube-face--top" />
          <div className="cube-face cube-face--bottom" />
        </div>
      </div>
      <span className="cube-coordinate cube-coordinate--top">03 × 03 × 03</span>
      <span className="cube-coordinate cube-coordinate--bottom">STAY CURIOUS</span>
    </div>
  );
}
