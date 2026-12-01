import { SITE } from '@/lib/site'
import { SERVICES, SERVICE_IMAGES } from '@/lib/data'

const TILES = SERVICES.map((s) => ({ alt: s.title, src: SERVICE_IMAGES[s.id].insta, desc: SERVICE_IMAGES[s.id].alt }))

const IgIcon = ({ s = 24 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
)

export default function Instagram() {
  return (
    <section id="instagram" aria-labelledby="ig-title" className="reveal active">
      <div className="container">
        <div className="section-header">
          <h2 id="ig-title">Instagram <span>@{SITE.instagramHandle}</span></h2>
          <div className="line"></div>
          <p>Güncel çalışmalarımız için bizi takip edin</p>
        </div>
        <div className="instagram-grid">
          {TILES.map((t, i) => (
            <a key={t.alt} href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="insta-card" aria-label={`${t.alt} — Instagram’da gör (yeni sekmede açılır)`} style={{ '--delay': `${i * 0.1}s` } as React.CSSProperties}>
              <img className="insta-img" src={t.src} alt={t.desc} width={600} height={600} loading="lazy" decoding="async" />
              <div className="insta-overlay"><IgIcon /><span>@{SITE.instagramHandle}</span></div>
            </a>
          ))}
        </div>
        <div className="insta-cta">
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="insta-btn"><IgIcon s={20} />Instagram’da Takip Et</a>
        </div>
      </div>
    </section>
  )
}