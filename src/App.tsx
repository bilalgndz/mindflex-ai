import { useEffect, useRef, useState } from 'react'
import { Brand } from './components/Brand'
import { LandingScreen } from './components/LandingScreen'
import { LeadForm } from './components/LeadForm'
import { QuizScreen } from './components/QuizScreen'
import { ResultScreen } from './components/ResultScreen'
import { questions } from './data/questions'
import type { AnswerMap, QuizResult } from './types'
import { areAnswersComplete, calculateResult, firstMissingQuestionIndex } from './utils/scoring'

type AppStep = 'landing' | 'quiz' | 'lead' | 'result'

function createSubmissionId(): string {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function friendlySaveError(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  const message = error instanceof Error ? error.message : ''
  if (message === 'firebase-not-configured') return 'Firebase bağlantısı yapılandırılmamış. Ortam değişkenlerini kontrol et.'
  if (code.includes('permission-denied')) return 'Kayıt izni reddedildi. Firestore güvenlik kurallarını kontrol et.'
  if (code.includes('unavailable') || code.includes('deadline-exceeded')) return 'Sunucuya ulaşılamadı. Bağlantını kontrol edip tekrar dene.'
  if (code.includes('resource-exhausted')) return 'Servis şu anda yoğun. Lütfen biraz sonra tekrar dene.'
  if (code.includes('invalid-argument')) return 'Gönderilen bilgiler doğrulanamadı. Bilgilerini kontrol et.'
  return 'Kaydın tamamlanamadı. Lütfen tekrar dene.'
}

function App() {
  const [step, setStep] = useState<AppStep>('landing')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [leadName, setLeadName] = useState('')
  const [confirmedResult, setConfirmedResult] = useState<QuizResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const submissionInFlight = useRef(false)
  const submissionId = useRef<string | null>(null)
  const answerTransitionLocked = useRef(false)
  const answerLockTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (answerLockTimer.current) clearTimeout(answerLockTimer.current)
  }, [])

  const resetQuiz = (destination: AppStep = 'quiz') => {
    setAnswers({})
    setQuestionIndex(0)
    setLeadName('')
    setConfirmedResult(null)
    setSubmitError(null)
    setIsLoading(false)
    submissionInFlight.current = false
    submissionId.current = null
    answerTransitionLocked.current = false
    if (answerLockTimer.current) clearTimeout(answerLockTimer.current)
    setStep(destination)
  }

  const handleAnswer = (optionId: string) => {
    if (answerTransitionLocked.current) return
    const question = questions[questionIndex]
    if (!question.options.some((option) => option.id === optionId)) return
    answerTransitionLocked.current = true
    answerLockTimer.current = setTimeout(() => {
      answerTransitionLocked.current = false
    }, 350)
    const nextAnswers = { ...answers, [question.id]: optionId }
    setAnswers(nextAnswers)

    if (questionIndex < questions.length - 1) {
      // Set an absolute index so a rapid double click cannot increment twice and skip a question.
      setQuestionIndex(questionIndex + 1)
      return
    }
    if (areAnswersComplete(nextAnswers)) setStep('lead')
    else setQuestionIndex(firstMissingQuestionIndex(nextAnswers))
  }

  const handleQuizBack = () => {
    if (questionIndex === 0) setStep('landing')
    else setQuestionIndex(questionIndex - 1)
  }

  const handleSubmit = async (name: string, email: string) => {
    if (submissionInFlight.current) return
    if (!areAnswersComplete(answers)) {
      setQuestionIndex(firstMissingQuestionIndex(answers))
      setStep('quiz')
      return
    }

    submissionInFlight.current = true
    setSubmitError(null)
    setIsLoading(true)
    try {
      const result = calculateResult(answers)
      const { saveLead } = await import('./lib/saveLead')
      submissionId.current ??= createSubmissionId()
      await saveLead({ id: submissionId.current, name, email, answers, result })
      // Result state is populated only after Firestore resolves successfully.
      setLeadName(name)
      setConfirmedResult(result)
      setStep('result')
    } catch (error) {
      console.error('Lead save failed', error)
      setSubmitError(friendlySaveError(error))
    } finally {
      submissionInFlight.current = false
      setIsLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" /><div className="ambient ambient-two" aria-hidden="true" /><div className="noise" aria-hidden="true" />
      <header className="site-header"><Brand /><span className="header-tag">AI CAREER DNA <i aria-hidden="true" /></span></header>
      {step === 'landing' && <LandingScreen onStart={() => resetQuiz('quiz')} />}
      {step === 'quiz' && <QuizScreen question={questions[questionIndex]} currentIndex={questionIndex} total={questions.length} selectedOptionId={answers[questions[questionIndex].id]} onAnswer={handleAnswer} onBack={handleQuizBack} />}
      {step === 'lead' && <LeadForm isLoading={isLoading} error={submitError} onSubmit={handleSubmit} onClearError={() => setSubmitError(null)} onBack={() => { setQuestionIndex(questions.length - 1); setStep('quiz') }} />}
      {step === 'result' && confirmedResult && <ResultScreen result={confirmedResult} name={leadName} onRestart={() => resetQuiz('quiz')} />}
      <footer>© {new Date().getFullYear()} MindFlex AI <span>•</span> Geleceğini esnet.</footer>
    </div>
  )
}

export default App
