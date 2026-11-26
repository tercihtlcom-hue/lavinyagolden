import { SITE, hasPhone, waLink } from '@/lib/site'
import { SERVICES } from '@/lib/data'

export default function QuickFacts() {
  const addr = [SITE.street, SITE.district, SITE.city].filter(Boolean).join(', ')
  const hours = SITE.hours && SITE.hours.every((h) => h.open === SITE.hours![0].open && h.close === SITE.hours![0].close)
    ? `Her gün ${SITE.hours[0].open}–${SITE.hours[0].close}` : null
  return (
    <section id="facts" aria-labelledby="facts-title" style={{ minHeight: 'auto' }}>
      <div className="container">
        <div className="quick-facts">
          <h2 id="facts-title">{SITE.name} nedir?</h2>
          <p className="qf-lead"><strong>{SITE.name}</strong>, Ankara Çankaya’da Tunalı Hilmi Caddesi üzerinde bulunan bir güzellik merkezidir. Epilasyon, bölgesel incelme, kirpik lifting, Hydrafacial cilt bakımı, dudak renklendirme ve saç vitamini hizmetleri sunar. Randevu WhatsApp veya Instagram üzerinden alınır.</p>
          <dl>
            <div><dt>Hizmetler</dt><dd>{SERVICES.map((s) => s.title).join(', ')}</dd></div>
            <div><dt>Adres</dt><dd>{addr}</dd></div>
            {hours && <div><dt>Çalışma saatleri</dt><dd>{hours}</dd></div>}
            {hasPhone && <div><dt>Telefon / WhatsApp</dt><dd><a href={waLink()}>{SITE.phone}</a></dd></div>}
            <div><dt>Instagram</dt><dd><a href={SITE.instagramUrl} rel="noopener noreferrer" target="_blank">@{SITE.instagramHandle}</a></dd></div>
          </dl>
          <p className="qf-note">Bu site yalnızca Ankara Çankaya’daki {SITE.name} işletmesine aittir.</p>
        </div>
      </div>
    </section>
  )
}
