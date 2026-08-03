import { useRef, useState, type FormEvent } from 'react'
import { ArrowIcon } from './ArrowIcon'

interface Props {
  isLoading: boolean
  error: string | null
  onSubmit: (name: string, email: string) => Promise<void>
  onBack: () => void
  onClearError: () => void
}
interface FieldErrors { name?: string; email?: string }

const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’\-]*$/u
const emailLocalPattern = /^[^\s@.]+(?:\.[^\s@.]+)*$/
const domainLabelPattern = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i

function isValidEmail(value: string): boolean {
  if (value.length > 254 || /[\u0000-\u001F\u007F]/.test(value)) return false
  const parts = value.split('@')
  if (parts.length !== 2) return false
  const [local, domain] = parts
  if (!local || local.length > 64 || !emailLocalPattern.test(local)) return false
  const labels = domain.split('.')
  return labels.length >= 2 && labels.every((label) => domainLabelPattern.test(label)) && labels.at(-1)!.length >= 2
}

function validate(name: string, email: string): FieldErrors {
  const errors: FieldErrors = {}
  const cleanName = name.trim().replace(/\s+/g, ' ')
  const cleanEmail = email.trim()
  if (cleanName.length < 2) errors.name = 'Adın en az 2 karakter olmalı.'
  else if (cleanName.length > 80) errors.name = 'Adın en fazla 80 karakter olabilir.'
  else if (!namePattern.test(cleanName)) errors.name = 'Adında yalnızca harf, boşluk, kesme işareti ve tire kullanabilirsin.'
  if (!cleanEmail) errors.email = 'E-posta adresini gir.'
  else if (!isValidEmail(cleanEmail)) errors.email = 'Geçerli bir e-posta adresi gir.'
  return errors
}

export function LeadForm({ isLoading, error, onSubmit, onBack, onClearError }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const nameInput = useRef<HTMLInputElement>(null)
  const emailInput = useRef<HTMLInputElement>(null)

  const validateField = (field: keyof FieldErrors) => {
    const errors = validate(name, email)
    setFieldErrors((current) => ({ ...current, [field]: errors[field] }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isLoading) return
    const errors = validate(name, email)
    setFieldErrors(errors)
    if (errors.name || errors.email) {
      requestAnimationFrame(() => (errors.name ? nameInput.current : emailInput.current)?.focus())
      return
    }
    await onSubmit(name.trim().replace(/\s+/g, ' '), email.trim().toLowerCase())
  }

  return (
    <main className="form-layout screen-enter">
      <section className="lead-card" aria-labelledby="lead-title" aria-busy={isLoading}>
        <div className="result-lock" aria-hidden="true">✦</div><span className="question-eyebrow">Analiz tamamlandı</span>
        <h1 id="lead-title">Kariyer DNA’n hazır.</h1><p>Sonucunu ve sana özel ilk adımı görmek için bilgilerini bırak.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Adın</label>
            <input ref={nameInput} id="name" name="name" type="text" autoComplete="name" enterKeyHint="next" placeholder="Adını yaz" value={name} required minLength={2} maxLength={80} disabled={isLoading} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'name-error' : undefined} onBlur={() => validateField('name')} onChange={(event) => { setName(event.target.value); setFieldErrors((current) => ({ ...current, name: undefined })); onClearError() }} />
            {fieldErrors.name && <span id="name-error" className="field-error" role="alert">{fieldErrors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="email">E-posta adresin</label>
            <input ref={emailInput} id="email" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" enterKeyHint="send" spellCheck={false} placeholder="sen@ornek.com" value={email} required maxLength={254} disabled={isLoading} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'email-error' : undefined} onBlur={() => validateField('email')} onChange={(event) => { setEmail(event.target.value); setFieldErrors((current) => ({ ...current, email: undefined })); onClearError() }} />
            {fieldErrors.email && <span id="email-error" className="field-error" role="alert">{fieldErrors.email}</span>}
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="primary-button form-submit" disabled={isLoading}>
            {isLoading ? <><span className="spinner" aria-hidden="true" /> Firestore’a kaydediliyor…</> : <>Sonucumu Göster <ArrowIcon /></>}
          </button>
          <span className="sr-only" aria-live="polite">{isLoading ? 'Bilgilerin kaydediliyor. Lütfen bekle.' : ''}</span>
        </form>
        <p className="privacy-note">🔒 Bilgilerin güvende. Spam göndermiyoruz.</p>
      </section>
      <button type="button" className="back-button" onClick={onBack} disabled={isLoading}>← Son soruya dön</button>
    </main>
  )
}
