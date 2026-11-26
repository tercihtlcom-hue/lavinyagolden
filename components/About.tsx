import ScrollRevealWrapper from './ScrollRevealWrapper'
import { SITE } from '@/lib/site'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-header reveal active">
          <h2 id="about-title">Hakkımız<span>da</span></h2>
          <div className="line"></div>
          <p>{SITE.name} kimdir?</p>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <ScrollRevealWrapper>
              <h3>Ankara’da Size Özel<br /><span>Güzellik Deneyimi</span></h3>
            </ScrollRevealWrapper>
            <ScrollRevealWrapper className="reveal-delay-1">
              <p><strong>{SITE.name}</strong>, Ankara Çankaya’da, Tunalı Hilmi Caddesi’nde epilasyon, bölgesel incelme, kirpik lifting, Hydrafacial cilt bakımı, dudak renklendirme ve saç vitamini hizmetleri sunan bir güzellik merkezidir.</p>
            </ScrollRevealWrapper>
            <ScrollRevealWrapper className="reveal-delay-2">
              <p>Her uygulamadan önce ihtiyacınızı dinler, cildinize ve beklentinize uygun bir plan oluştururuz. Hijyene ve sizi rahat hissettirecek bir ortama önem veririz.</p>
              <p>Güncel çalışmalarımızı ve kampanyalarımızı Instagram’da <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-pink)' }}>@{SITE.instagramHandle}</a> hesabımızdan takip edebilirsiniz.</p>
            </ScrollRevealWrapper>
            <div className="about-stats">
              <ScrollRevealWrapper className="reveal-delay-1"><div className="stat"><span className="stat-number">6</span><span className="stat-label">Uzman Hizmet</span></div></ScrollRevealWrapper>
              <ScrollRevealWrapper className="reveal-delay-2"><div className="stat"><span className="stat-number">1:1</span><span className="stat-label">Kişiye Özel Plan</span></div></ScrollRevealWrapper>
              <ScrollRevealWrapper className="reveal-delay-3"><div className="stat"><span className="stat-number">7 Gün</span><span className="stat-label">09:30 – 19:30</span></div></ScrollRevealWrapper>
            </div>
          </div>
          <ScrollRevealWrapper className="reveal-delay-2">
            <div className="about-image">
              <div className="img-frame">
                <img src="/images/lavinya-tabela.png" alt={`${SITE.name} güzellik merkezi Lavinya tabelası`} width={284} height={333} loading="lazy" decoding="async" />
              </div>
              <div className="accent"></div>
            </div>
          </ScrollRevealWrapper>
        </div>
      </div>
    </section>
  )
}
