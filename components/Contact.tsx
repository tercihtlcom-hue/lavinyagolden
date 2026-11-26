import { SITE, hasPhone, hasWhatsapp, waLink, mapsLink } from '@/lib/site'

export default function Contact() {
  const addr = [SITE.street, SITE.district, SITE.city].filter(Boolean).join(', ')
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-header reveal active">
          <h2 id="contact-title">İleti<span>şim</span></h2>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="section-wp-link" aria-label="WhatsApp ile iletişim">
            <i className="fab fa-whatsapp section-wp-icon"></i>
          </a>
          <div className="line"></div>
          <p>Randevu ve bilgi için bize yazın</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal active">
            <h3>Bize Ulaşın</h3>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="contact-item" style={{ textDecoration: 'none', display: 'flex' }}>
              <div className="icon">📍</div>
              <div className="info"><h4>Adres</h4><p>{SITE.street ? addr : `${SITE.city} — adres için WhatsApp’tan yazın`}</p></div>
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="contact-item" style={{ textDecoration: 'none', display: 'flex' }}>
              <div className="icon">💬</div>
              <div className="info"><h4>WhatsApp</h4><p>{hasWhatsapp ? SITE.phone : 'WhatsApp randevu hattı'}</p></div>
            </a>
            {hasPhone && (
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="contact-item" style={{ textDecoration: 'none', display: 'flex' }}>
                <div className="icon">📞</div>
                <div className="info"><h4>Telefon</h4><p>{SITE.phone}</p></div>
              </a>
            )}
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="contact-item" style={{ textDecoration: 'none', display: 'flex' }}>
              <div className="icon">📸</div>
              <div className="info"><h4>Instagram</h4><p>@{SITE.instagramHandle}</p></div>
            </a>
            {SITE.email && (
              <a href={`mailto:${SITE.email}`} className="contact-item" style={{ textDecoration: 'none', display: 'flex' }}>
                <div className="icon">✉️</div>
                <div className="info"><h4>E-posta</h4><p>{SITE.email}</p></div>
              </a>
            )}
          </div>
          <div className="contact-hours reveal reveal-delay-2 active">
            <h3>Çalışma Saatleri</h3>
            {SITE.hours ? (
              SITE.hours.map((h) => (
                <div key={h.day} className={`hours-row${h.open === 'Kapalı' ? ' closed' : ''}`}>
                  <span className="day">{h.day}</span><span className="time">{h.open === 'Kapalı' ? 'Kapalı' : `${h.open} - ${h.close}`}</span>
                </div>
              ))
            ) : (
              <p style={{ opacity: 0.85, lineHeight: 1.7 }}>Çalışma saatleri ve müsait randevu günleri için WhatsApp’tan bize yazabilirsiniz.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
