import './index.css'

const Counter = ({
  type,
  count = 0,
  label,
  onClick,
  isActive,
  testid,
  imgAlt,
  isRaw = false,
}) => {
  const iconMap = {
    confirmed: '✓',
    active: '⚡',
    recovered: '♥',
    deceased: '✝',
  }

  const Wrapper = onClick ? 'button' : 'div'

  // display count as raw string when requested by tests, otherwise formatted
  const displayCount = isRaw
    ? String(count)
    : Number(count).toLocaleString('en-IN')

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      className={`counter counter-${type} ${isActive ? 'counter-active' : ''} ${
        onClick ? 'counter-clickable' : ''
      }`}
      onClick={onClick}
      testid={testid}
    >
      <div className="counter-content">
        <div className="counter-header">
          <span className="counter-icon">{iconMap[type]}</span>
          <p className="counter-label">{label}</p>
        </div>
        <p className="counter-count">{displayCount}</p>
      </div>

      {imgAlt && (
        <img
          src={`/images/${type}.png`}
          alt={imgAlt}
          className="counter-image"
        />
      )}
    </Wrapper>
  )
}

export default Counter
