import { SITE } from '@/lib/site'

export default function Footer() {
  return (
    <footer>
      <a href="#home" className="logo">{SITE.name}</a>
      <p>© {new Date().getFullYear()} {SITE.name}. Tüm hakları saklıdır.</p>
      <div style={{ marginTop: 24 }}>
        <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: 'var(--neon-pink)', textDecoration: 'none', fontWeight: 700, fontSize: '1.1rem' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          @{SITE.instagramHandle}
        </a>
      </div>
      <p>Ankara • Epilasyon • Bölgesel İncelme • Kirpik Lifting • Hydrafacial • Dudak Renklendirme • Saç Vitamini</p>
    </footer>
  )
}
