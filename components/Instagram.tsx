import { SITE } from '@/lib/site'

type Tile = { alt: string; src?: string; em?: string; label?: string; a?: string; b?: string }

// Gerçek paylaşım fotoğraflarını public/images/ içine koyup `src` ile bağlayabilirsin.
const TILES: Tile[] = [
  { alt: 'Dudak renklendirme', src: '/images/dudak-renklendirme.webp' },
  { alt: 'Lavinya Golden Ankara tabelası', src: '/images/lavinya-tabela.png' },
  { alt: 'Kirpik lifting', src: '/images/kirpik-lifting.svg' },
  { alt: 'Epilasyon', em: '🌸', label: 'Epilasyon', a: '#4c1d95', b: '#1e1b4b' },
  { alt: 'Hydrafacial cilt bakımı', em: '✨', label: 'Hydrafacial', a: '#9d174d', b: '#1e1b4b' },
  { alt: 'Saç vitamini', em: '💇‍♀️', label: 'Saç Vitamini', a: '#155e75', b: '#1e1b4b' },
]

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
            <a key={t.alt} href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="insta-card" aria-label={`${t.alt} — Instagram’da gör`} style={{ '--delay': `${i * 0.1}s` } as React.CSSProperties}>
              {t.src ? (
                <div className="insta-img" role="img" aria-label={t.alt} style={{ backgroundImage: `url("${t.src}")` }}></div>
              ) : (
                <div className="insta-tile" style={{ '--tile-a': t.a, '--tile-b': t.b } as React.CSSProperties}>
                  <span className="em" aria-hidden="true">{t.em}</span>
                  <span className="tt">{t.label}</span>
                </div>
              )}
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
