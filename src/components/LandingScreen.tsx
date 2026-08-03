import { ArrowIcon } from './ArrowIcon'

export function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <main className="landing screen-enter">
      <div className="hero-copy">
        <div className="eyebrow-pill"><i aria-hidden="true" /> 30 saniyelik kariyer testi</div>
        <h1>Yapay Zekâ Gelecekte Seni Hangi Mesleğe <span>Dönüştürecek?</span></h1>
        <p>30 saniyelik testi çöz, sana en uygun yeni nesil kariyeri keşfet.</p>
        <button className="primary-button" type="button" onClick={onStart}>Teste Başla <ArrowIcon /></button>
        <div className="trust-row" aria-label="Test özellikleri"><span><b aria-hidden="true">✓</b> Ücretsiz</span><span><b aria-hidden="true">✓</b> 5 kısa soru</span><span><b aria-hidden="true">✓</b> Kişisel sonuç</span></div>
      </div>
      <div className="dna-visual" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="core-card"><div className="core-glow" /><span className="core-label">CAREER DNA</span><strong>AI</strong><span className="core-status"><i /> Analiz edilmeye hazır</span></div>
        <span className="floating-chip chip-one">✦ Yaratıcılık</span><span className="floating-chip chip-two">⌁ Analitik</span><span className="floating-chip chip-three">↗ Vizyon</span>
      </div>
    </main>
  )
}
