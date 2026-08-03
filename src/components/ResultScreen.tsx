import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { QuizResult } from '../types'

interface Props { result: QuizResult; name: string; onRestart: () => void }

function clipboardFallback(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  return copied
}

export function ResultScreen({ result, name, onRestart }: Props) {
  const { career, percentage } = result
  const [shareStatus, setShareStatus] = useState('')
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (statusTimer.current) clearTimeout(statusTimer.current) }, [])
  const showStatus = (message: string) => {
    setShareStatus(message)
    if (statusTimer.current) clearTimeout(statusTimer.current)
    statusTimer.current = setTimeout(() => setShareStatus(''), 3000)
  }
  const handleShare = async () => {
    const text = `MindFlex AI Career DNA sonucum: ${career.title} — %${percentage} uyum.`
    if (navigator.share) {
      try {
        await navigator.share({ title: 'MindFlex AI Career DNA', text, url: window.location.href })
        showStatus('Sonucun paylaşıldı.')
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      const shareText = `${text} ${window.location.href}`
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareText)
      else if (!clipboardFallback(shareText)) throw new Error('copy-failed')
      showStatus('Sonuç bağlantısı panoya kopyalandı.')
    } catch (error) {
      console.error('Result share failed', error)
      showStatus('Paylaşım yapılamadı. Lütfen tekrar dene.')
    }
  }

  return (
    <main className="result-layout screen-enter">
      <section className="result-card" aria-labelledby="result-title">
        <div className="result-topline"><span>CAREER DNA // MATCH</span><i>Analiz tamamlandı</i></div>
        <div className="match-row">
          <div><span className="question-eyebrow">Senin yeni nesil kariyerin</span><h1 id="result-title" className={`result-title bg-gradient-to-r ${career.accent}`}>{career.title}</h1></div>
          <div className="score-ring" role="img" aria-label={`Yüzde ${percentage} kariyer uyumu`} style={{ '--score': `${percentage * 3.6}deg` } as CSSProperties}><div><strong>%{percentage}</strong><span>uyum</span></div></div>
        </div>
        <p className="result-description"><b>{name},</b> {career.description}</p>
        <div className="insight-grid">
          <article><span className="insight-icon" aria-hidden="true">✦</span><div><small>En güçlü yeteneğin</small><strong>{career.strongestSkill}</strong></div></article>
          <article><span className="insight-icon" aria-hidden="true">↗</span><div><small>Önce bunu öğren</small><strong>{career.firstSkill}</strong></div></article>
          <article><span className="insight-icon" aria-hidden="true">◷</span><div><small>Tahmini geçiş süresi</small><strong>{career.transitionTime}</strong></div></article>
        </div>
        <div className="success-banner" role="status"><span aria-hidden="true">✓</span><div><strong>MindFlex AI bekleme listesine katıldın</strong><small>Yeni program ve içeriklerden ilk sen haberdar olacaksın.</small></div></div>
        <div className="result-actions">
          <button type="button" className="primary-button" onClick={handleShare}>↗ Sonucu Paylaş</button>
          <button type="button" className="secondary-button" onClick={onRestart}>↻ Testi Yeniden Başlat</button>
        </div>
        <p className="share-status" role="status" aria-live="polite">{shareStatus}</p>
      </section>
    </main>
  )
}
