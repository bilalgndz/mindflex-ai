import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { AnswerMap, QuizResult } from '../types'
import { db, isFirebaseConfigured } from './firebase'

interface LeadPayload { id: string; name: string; email: string; answers: AnswerMap; result: QuizResult }

export async function saveLead({ id, name, email, answers, result }: LeadPayload): Promise<void> {
  if (!isFirebaseConfigured || !db) throw new Error('firebase-not-configured')

  await setDoc(doc(db, 'careerQuizLeads', id), {
    submissionId: id,
    name,
    email,
    answers,
    calculatedCareer: result.career.title,
    careerId: result.career.id,
    score: result.percentage,
    careerScores: result.scores,
    createdAt: serverTimestamp(),
  })
}
