function getEmoji(pct) {
  if (pct === 100) return '🏆'
  if (pct >= 80) return '🌟'
  if (pct >= 60) return '😊'
  if (pct >= 40) return '💪'
  return '📚'
}

function getMessage(pct) {
  if (pct === 100) return 'Perfecte! Ets una experta en l\'Edat Antiga!'
  if (pct >= 80) return 'Molt bé, Vera! Tens moltes coses molt ben apreses!'
  if (pct >= 60) return 'Bé! Però encara hi ha coses per repassar 😉'
  if (pct >= 40) return 'Ànims! Amb una mica més de repàs ho aconseguiràs!'
  return 'Cal repassar els apunts. Tu pots, Vera! 💪'
}

export default function Results({ questions, answers, onRestart }) {
  const correct = answers.filter(a => a.result === 'correct').length
  const wrong = answers.filter(a => a.result === 'wrong').length
  const skipped = answers.filter(a => a.result === 'skip').length
  const counted = correct + wrong
  const pct = counted === 0 ? 0 : Math.round((correct / counted) * 100)

  const wrongQuestions = answers
    .filter(a => a.result === 'wrong')
    .map(a => questions.find(q => q.id === a.questionId))
    .filter(Boolean)

  const skippedQuestions = answers
    .filter(a => a.result === 'skip')
    .map(a => questions.find(q => q.id === a.questionId))
    .filter(Boolean)

  return (
    <div className="screen results-screen">
      <div className="results-trophy">{getEmoji(pct)}</div>
      <h2 className="results-title">Resultats</h2>
      <p className="results-message">{getMessage(pct)}</p>

      <div className="results-stats">
        <div className="stat-box stat-correct">
          <span className="stat-num">{correct}</span>
          <span className="stat-label">✅ Correctes</span>
        </div>
        <div className="stat-box stat-wrong">
          <span className="stat-num">{wrong}</span>
          <span className="stat-label">❌ Incorrectes</span>
        </div>
        <div className="stat-box stat-skip">
          <span className="stat-num">{skipped}</span>
          <span className="stat-label">📖 Consultades</span>
        </div>
      </div>

      <div className="score-circle">
        <span className="score-pct">{pct}%</span>
        <span className="score-sub">d'encerts</span>
      </div>

      {wrongQuestions.length > 0 && (
        <div className="review-section">
          <h3 className="review-title">❌ Preguntes a repassar:</h3>
          {wrongQuestions.map(q => (
            <div key={q.id} className="review-item">
              <p className="review-q">
                <strong>{q.tipus === 'buit' ? '✏️' : '🔘'} {q.pregunta.replace('_____', '____')}</strong>
              </p>
              <p className="review-ref">💡 {q.referencia}</p>
            </div>
          ))}
        </div>
      )}

      {skippedQuestions.length > 0 && (
        <div className="review-section review-skipped">
          <h3 className="review-title">📖 Preguntes que has consultat:</h3>
          {skippedQuestions.map(q => (
            <div key={q.id} className="review-item">
              <p className="review-q">
                <strong>{q.pregunta.replace('_____', '____')}</strong>
              </p>
              <p className="review-ref">💡 {q.referencia}</p>
            </div>
          ))}
        </div>
      )}

      <div className="results-actions">
        <button className="btn btn-primary btn-big" onClick={onRestart}>
          🔄 Tornar a jugar
        </button>
      </div>
    </div>
  )
}
