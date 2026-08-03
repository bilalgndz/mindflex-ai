import { careers } from '../data/careers'
import { questions } from '../data/questions'
import type { AnswerMap, CareerId, CareerScores, QuizResult } from '../types'

const careerIds = Object.keys(careers) as CareerId[]
const emptyScores = () => Object.fromEntries(careerIds.map((id) => [id, 0])) as CareerScores
const maximumScores = questions.reduce<CareerScores>((totals, question) => {
  careerIds.forEach((careerId) => {
    totals[careerId] += Math.max(...question.options.map((option) => option.weights[careerId] ?? 0))
  })
  return totals
}, emptyScores())

export function areAnswersComplete(answers: AnswerMap): boolean {
  return questions.every((question) => question.options.some((option) => option.id === answers[question.id]))
}

export function firstMissingQuestionIndex(answers: AnswerMap): number {
  const index = questions.findIndex((question) => !question.options.some((option) => option.id === answers[question.id]))
  return index < 0 ? 0 : index
}

export function calculateResult(answers: AnswerMap): QuizResult {
  if (!areAnswersComplete(answers)) throw new Error('quiz-incomplete')

  const scores = emptyScores()
  questions.forEach((question) => {
    const option = question.options.find((item) => item.id === answers[question.id])!
    Object.entries(option.weights).forEach(([careerId, points]) => {
      scores[careerId as CareerId] += points ?? 0
    })
  })

  const normalized = Object.fromEntries(careerIds.map((id) => [id, scores[id] / maximumScores[id]])) as CareerScores
  const ranked = [...careerIds].sort((a, b) => normalized[b] - normalized[a] || scores[b] - scores[a] || careerIds.indexOf(a) - careerIds.indexOf(b))
  const winningId = ranked[0]
  const separationBonus = Math.min(4, Math.max(0, normalized[winningId] - normalized[ranked[1]]) * 12)
  const percentage = Math.min(98, Math.max(65, Math.round(64 + normalized[winningId] * 30 + separationBonus)))

  return { career: careers[winningId], percentage, scores }
}
