export type CareerId = 'ai-product-manager' | 'ai-engineer' | 'data-analyst' | 'ux-ui-designer' | 'ai-content-strategist' | 'digital-entrepreneur'
export type CareerScores = Record<CareerId, number>

export interface QuizOption { id: string; label: string; weights: Partial<CareerScores> }
export interface QuizQuestion { id: string; eyebrow: string; question: string; options: QuizOption[] }
export interface CareerProfile {
  id: CareerId
  title: string
  description: string
  strongestSkill: string
  firstSkill: string
  transitionTime: string
  accent: string
}
export interface QuizResult { career: CareerProfile; percentage: number; scores: CareerScores }
export type AnswerMap = Record<string, string>
