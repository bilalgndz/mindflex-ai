import type { QuizQuestion } from '../types'
import { ProgressBar } from './ProgressBar'

interface Props { question: QuizQuestion; currentIndex: number; total: number; selectedOptionId?: string; onAnswer: (id: string) => void; onBack: () => void }
const letters = ['A', 'B', 'C', 'D']

export function QuizScreen({ question, currentIndex, total, selectedOptionId, onAnswer, onBack }: Props) {
  return (
    <main className="quiz-layout screen-enter" key={question.id}>
      <ProgressBar current={currentIndex + 1} total={total} />
      <section className="quiz-card" aria-labelledby="question-title">
        <span className="question-eyebrow">{question.eyebrow}</span><h1 id="question-title">{question.question}</h1>
        <div className="options" role="group" aria-labelledby="question-title">
          {question.options.map((option, index) => (
            <button type="button" className={`option-button${selectedOptionId === option.id ? ' is-selected' : ''}`} key={option.id} aria-pressed={selectedOptionId === option.id} onClick={() => onAnswer(option.id)}>
              <span className="option-letter" aria-hidden="true">{letters[index]}</span><span>{option.label}</span><span className="option-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </section>
      <button type="button" className="back-button" onClick={onBack}>← Geri dön</button>
    </main>
  )
}
