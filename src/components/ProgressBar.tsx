export function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="progress-wrap" role="progressbar" aria-label="Quiz ilerlemesi" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current} aria-valuetext={`${total} sorudan ${current}. soru`}>
      <div className="progress-meta"><span>Soru {String(current).padStart(2, '0')}</span><span>{String(total).padStart(2, '0')}</span></div>
      <div className="progress-track" aria-hidden="true"><div className="progress-fill" style={{ width: `${(current / total) * 100}%` }} /></div>
    </div>
  )
}
