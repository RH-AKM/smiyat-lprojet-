function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <header className={`section-title${light ? ' section-title-light' : ''}`}>
      <p>{kicker}</p>
      <h2>{title}</h2>
      {text && <span>{text}</span>}
    </header>
  )
}

export default SectionTitle
