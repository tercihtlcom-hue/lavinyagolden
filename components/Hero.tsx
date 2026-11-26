import ScrollRevealWrapper from './ScrollRevealWrapper'
import { SITE, waLink } from '@/lib/site'

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero">
          <ScrollRevealWrapper>
            <div className="hero-badge"><span className="dot"></span><span>{SITE.name} Güzellik Merkezi</span></div>
          </ScrollRevealWrapper>
          <ScrollRevealWrapper className="reveal-delay-1">
            <h1 id="hero-title">Ankara’da Güzellik<br /><span>& Cilt Bakımı</span></h1>
          </ScrollRevealWrapper>
          <ScrollRevealWrapper className="reveal-delay-2">
            <div className="hero-card">
              <p className="hero-sub">
                {SITE.name}; epilasyon, bölgesel incelme, kirpik lifting, Hydrafacial cilt bakımı,
                dudak renklendirme ve saç vitamini hizmetleriyle kendinizi en iyi hissetmeniz için burada.
              </p>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hero-cta">
                WhatsApp’tan Randevu Al
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
              </a>
              <p style={{ marginTop: 16 }}><a href="#services" style={{ color: 'var(--neon-pink)' }}>Hizmetlerimizi keşfedin →</a></p>
            </div>
          </ScrollRevealWrapper>
          <div className="scroll-indicator" aria-hidden="true">
            <span>Keşfet</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>
    </section>
  )
}
