export default function AutoScrollMarquee({ items, label, className = '', decorative = false }) {
  if (!items.length) return null

  return (
    <div
      className={`skills-marquee ${className}`}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      <div className="skills-marquee-track">
        {[0, 1].map(copy => (
          <div className="skills-marquee-group" key={copy} aria-hidden={copy === 1}>
            {items.map((name, index) => <span className="skills-marquee-item" key={`${name}-${index}`}>{name}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
