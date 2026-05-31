const OPTIONS = [5, 10, 15, 20, 30]

export default function QuestionSelector({ total, onStart, onBack }) {
  return (
    <div className="screen selector-screen">
      <button className="btn btn-back" onClick={onBack}>← Tornar</button>
      <div className="selector-icon">🎯</div>
      <h2 className="selector-title">Quantes preguntes vols fer?</h2>
      <p className="selector-subtitle">
        Hi ha <strong>{total} preguntes</strong> en total.<br />
        Tria quantes vols respondre avui:
      </p>
      <div className="options-grid">
        {OPTIONS.filter(n => n <= total).map(n => (
          <button
            key={n}
            className="btn btn-option"
            onClick={() => onStart(n)}
          >
            <span className="option-number">{n}</span>
            <span className="option-label">preguntes</span>
          </button>
        ))}
        <button
          className="btn btn-option btn-option-all"
          onClick={() => onStart(total)}
        >
          <span className="option-number">Totes!</span>
          <span className="option-label">{total} preguntes</span>
        </button>
      </div>
      <p className="selector-note">
        💡 Les preguntes s'escullen a l'atzar cada cop
      </p>
    </div>
  )
}
