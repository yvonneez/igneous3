import React, { useState } from 'react'

const lesson = {
  title: 'Igneous Rocks',
  sections: [
    {
      heading: 'What are igneous rocks?',
      text: 'Igneous rocks are formed by the cooling and solidification of molten rock (magma or lava). They are one of the three main rock types, alongside sedimentary and metamorphic rocks.'
    },
    {
      heading: 'Intrusive vs Extrusive',
      text: 'Intrusive igneous rocks form when magma cools slowly beneath Earth\'s surface, producing large crystals (e.g., granite). Extrusive igneous rocks form when lava cools quickly on the surface, producing small crystals (e.g., basalt).'
    },
    {
      heading: 'Common examples',
      text: 'Granite (intrusive), Diorite (intrusive), Basalt (extrusive), Rhyolite (extrusive). Texture and mineral composition determine specific rock names.'
    },
    {
      heading: 'Key terms',
      text: 'Magma (molten rock below surface), Lava (molten rock on surface), Crystallisation (formation of crystals), Texture (grain size, e.g., fine-grained or coarse-grained).'
    }
  ]
}

const quizQuestions = [
  { id: 1, q: 'Igneous rocks are formed by:', options: ['Accumulation of sediments', 'Cooling and solidification of molten rock', 'Alteration by heat and pressure'], answerIndex: 1 },
  { id: 2, q: 'Which rock is an intrusive igneous rock?', options: ['Basalt', 'Rhyolite', 'Granite'], answerIndex: 2 },
  { id: 3, q: 'An extrusive igneous rock generally has:', options: ['Large crystals', 'Very small or no visible crystals', 'Formed deep within Earth'], answerIndex: 1 },
  { id: 4, q: 'Lava is:', options: ['Molten rock beneath the surface', 'Molten rock on the surface', 'Solidified sediment'], answerIndex: 1 }
]

export default function App() {
  const [answers, setAnswers] = useState({})
  const [showAnswers, setShowAnswers] = useState(false)

  function selectOption(qid, idx) {
    setAnswers(prev => ({ ...prev, [qid]: idx }))
  }

  function score() {
    let correct = 0
    quizQuestions.forEach(q => {
      if (answers[q.id] === q.answerIndex) correct++
    })
    return correct
  }

  return (
    <div className="container">
      <header>
        <h1>{lesson.title}</h1>
        <p className="subtitle">Quick geography lesson + interactive quiz</p>
      </header>

      <main>
        {lesson.sections.map((s, i) => (
          <section key={i} className="lesson-section">
            <h2>{s.heading}</h2>
            <p>{s.text}</p>
          </section>
        ))}

        <section className="quiz">
          <h2>Quiz</h2>
          {quizQuestions.map(q => (
            <div key={q.id} className="question-card">
              <p className="q">{q.id}. {q.q}</p>
              <div className="options">
                {q.options.map((opt, idx) => {
                  const isSelected = answers[q.id] === idx
                  const isCorrect = q.answerIndex === idx
                  return (
                    <button
                      key={idx}
                      className={`opt ${isSelected ? 'selected' : ''} ${showAnswers ? (isCorrect ? 'correct' : '') : ''}`}
                      onClick={() => selectOption(q.id, idx)}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  )
                })}
              </div>
              {showAnswers && (
                <p className="answer">Answer: {String.fromCharCode(65 + q.answerIndex)}. {q.options[q.answerIndex]}</p>
              )}
            </div>
          ))}

          <div className="quiz-actions">
            <button onClick={() => setShowAnswers(a => !a)} className="btn">{showAnswers ? 'Hide Answers' : 'Show Answers'}</button>
            <button onClick={() => alert(`You scored ${score()} / ${quizQuestions.length}`)} className="btn secondary">Submit (shows score)</button>
          </div>
        </section>
      </main>

      <footer>
        <p>Created for classroom use — ready to deploy to Vercel.</p>
      </footer>
    </div>
  )
}