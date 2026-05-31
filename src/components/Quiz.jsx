import { useState } from 'react'

// Shuffle options but keep track of where the correct answer went
function shuffleOptions(question) {
  const indexed = question.opcions.map((text, i) => ({ text, isCorrect: i === question.correcta }))
  const shuffled = [...indexed].sort(() => Math.random() - 0.5)
  const newCorrecta = shuffled.findIndex(o => o.isCorrect)
  return { shuffledOpcions: shuffled.map(o => o.text), newCorrecta: newCorrecta }
}

function QuestionCard({ question, questionNumber, total, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [shuffled] = useState(() => shuffleOptions(question))

  const { shuffledOpcions, newCorrecta } = shuffled

  function handleSelect(idx) {
    if (confirmed) return
    setSelected(idx)
  }

  function handleConfirm() {
    if (selected === null) return
    setConfirmed(true)
  }

  function handleDontKnow() {
    setShowHint(true)
  }

  function handleNext(result) {
    onAnswer(result)
  }

  const isCorrect = confirmed && selected === newCorrecta

  // Render the question text with blank for "buit" type
  function renderPregunta() {
    if (question.tipus === 'buit') {
      const parts = question.pregunta.split('_____')
      if (confirmed) {
        const word = shuffledOpcions[newCorrecta]
        return (
          <span>
            {parts[0]}
            <span className={`fill-blank filled ${isCorrect ? 'correct' : 'incorrect'}`}>
              {word}
            </span>
            {parts[1]}
          </span>
        )
      }
      if (selected !== null) {
        return (
          <span>
            {parts[0]}
            <span className="fill-blank selected-blank">{shuffledOpcions[selected]}</span>
            {parts[1]}
          </span>
        )
      }
      return (
        <span>
          {parts[0]}
          <span className="fill-blank empty-blank">?</span>
          {parts[1]}
        </span>
      )
    }
    return question.pregunta
  }

  if (showHint) {
    return (
      <div className="question-card hint-card">
        <div className="progress-bar-wrap">
          <div className="progress-bar" style={{ width: `${(questionNumber / total) * 100}%` }} />
        </div>
        <p className="question-count">{questionNumber} / {total}</p>
        <div className="hint-icon">📖</div>
        <h3 className="hint-title">D'on surt la resposta?</h3>
        <p className="hint-text">{question.referencia}</p>
        <p className="hint-answer">
          La resposta correcta és: <strong>{shuffledOpcions[newCorrecta]}</strong>
        </p>
        <p className="hint-note">⚠️ Aquesta pregunta no comptarà com a bona ni dolenta.</p>
        <button className="btn btn-primary" onClick={() => handleNext('skip')}>
          Següent pregunta →
        </button>
      </div>
    )
  }

  return (
    <div className={`question-card ${confirmed ? (isCorrect ? 'card-correct' : 'card-incorrect') : ''}`}>
      <div className="progress-bar-wrap">
        <div className="progress-bar" style={{ width: `${(questionNumber / total) * 100}%` }} />
      </div>
      <div className="question-meta">
        <span className="question-count">{questionNumber} / {total}</span>
        <span className={`question-badge ${question.tipus === 'buit' ? 'badge-buit' : 'badge-test'}`}>
          {question.tipus === 'buit' ? '✏️ Completa' : '🔘 Test'}
        </span>
      </div>

      <p className="question-text">{renderPregunta()}</p>

      <div className="options-list">
        {shuffledOpcions.map((opcio, idx) => {
          let cls = 'btn btn-option-quiz'
          if (confirmed) {
            if (idx === newCorrecta) cls += ' option-correct'
            else if (idx === selected && selected !== newCorrecta) cls += ' option-wrong'
            else cls += ' option-disabled'
          } else if (selected === idx) {
            cls += ' option-selected'
          }
          return (
            <button
              key={idx}
              className={cls}
              onClick={() => handleSelect(idx)}
              disabled={confirmed}
            >
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              {opcio}
              {confirmed && idx === newCorrecta && <span className="option-icon">✅</span>}
              {confirmed && idx === selected && selected !== newCorrecta && <span className="option-icon">❌</span>}
            </button>
          )
        })}
      </div>

      {!confirmed && (
        <div className="action-row">
          <button
            className="btn btn-dontknow"
            onClick={handleDontKnow}
          >
            🤔 No ho sé, vull veure d'on surt
          </button>
          <button
            className="btn btn-primary"
            disabled={selected === null}
            onClick={handleConfirm}
          >
            Confirmar
          </button>
        </div>
      )}

      {confirmed && (
        <div className="feedback-row">
          <div className={`feedback-msg ${isCorrect ? 'feedback-ok' : 'feedback-fail'}`}>
            {isCorrect
              ? '🎉 Molt bé! Resposta correcta!'
              : `❌ Ups! La correcta era: "${shuffledOpcions[newCorrecta]}"`}
          </div>
          {!isCorrect && (
            <p className="hint-inline">💡 {question.referencia}</p>
          )}
          <button className="btn btn-primary" onClick={() => handleNext(isCorrect ? 'correct' : 'wrong')}>
            {questionNumber === total ? 'Veure resultats 🏆' : 'Següent →'}
          </button>
        </div>
      )}
    </div>
  )
}

export default function Quiz({ questions, onFinish }) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState([])

  function handleAnswer(result) {
    const newAnswers = [...answers, { questionId: questions[current].id, result }]
    setAnswers(newAnswers)
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      onFinish(newAnswers)
    }
  }

  return (
    <div className="quiz-screen">
      <QuestionCard
        key={questions[current].id}
        question={questions[current]}
        questionNumber={current + 1}
        total={questions.length}
        onAnswer={handleAnswer}
      />
    </div>
  )
}
