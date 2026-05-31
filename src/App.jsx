import { useState, useEffect } from 'react'
import Welcome from './components/Welcome'
import QuestionSelector from './components/QuestionSelector'
import Quiz from './components/Quiz'
import Results from './components/Results'

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [allQuestions, setAllQuestions] = useState([])
  const [selectedQuestions, setSelectedQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('./data/preguntes.json')
      .then(r => r.json())
      .then(data => {
        setAllQuestions(data.preguntes)
        setLoading(false)
      })
      .catch(() => {
        setError('No s\'ha pogut carregar les preguntes 😢')
        setLoading(false)
      })
  }, [])

  function handleStartQuiz(numQuestions) {
    // Shuffle and pick N questions
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5)
    setSelectedQuestions(shuffled.slice(0, numQuestions))
    setAnswers([])
    setScreen('quiz')
  }

  function handleFinish(finalAnswers) {
    setAnswers(finalAnswers)
    setScreen('results')
  }

  function handleRestart() {
    setScreen('welcome')
    setSelectedQuestions([])
    setAnswers([])
  }

  if (loading) return (
    <div className="loading-screen">
      <div className="loading-emoji">🏛️</div>
      <p>Carregant les preguntes...</p>
    </div>
  )

  if (error) return (
    <div className="loading-screen">
      <div className="loading-emoji">😢</div>
      <p>{error}</p>
    </div>
  )

  return (
    <div className="app">
      {screen === 'welcome' && (
        <Welcome onContinue={() => setScreen('selector')} />
      )}
      {screen === 'selector' && (
        <QuestionSelector
          total={allQuestions.length}
          onStart={handleStartQuiz}
          onBack={() => setScreen('welcome')}
        />
      )}
      {screen === 'quiz' && (
        <Quiz
          questions={selectedQuestions}
          onFinish={handleFinish}
        />
      )}
      {screen === 'results' && (
        <Results
          questions={selectedQuestions}
          answers={answers}
          onRestart={handleRestart}
        />
      )}
    </div>
  )
}
