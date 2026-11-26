'use client'
import { QRCodeSVG } from 'qrcode.react'
import { SITE, waLink } from '@/lib/site'

export default function QRCodeSection() {
  return (
    <section id="qr" className="qr-section" aria-label="QR kodlar">
      <div className="container">
        <div className="section-header reveal active">
          <h2>Bizi <span>Tarayın</span></h2>
          <div className="line"></div>
          <p>QR kodu okutarak sitemize hızlıca ulaşın</p>
        </div>
        <div className="qr-wrap">
          <div className="qr-card reveal active">
            <div className="qr-frame">
              <QRCodeSVG value={waLink()} size={180} bgColor="#0d0d1a" fgColor="#25d366" level="H" />
              <div className="qr-logo"><i className="fab fa-whatsapp"></i></div>
            </div>
            <p className="qr-label">WhatsApp Randevu</p>
          </div>
          <div className="qr-card reveal reveal-delay-1 active">
            <div className="qr-frame">
              <QRCodeSVG value={SITE.url} size={180} bgColor="#0d0d1a" fgColor="#ff6b9d" level="H" />
              <div className="qr-logo" style={{ color: 'var(--neon-pink)' }}>
                <span style={{ fontFamily: 'var(--font-playfair), "Playfair Display", serif', fontSize: '1.5rem', fontWeight: 400 }}>L</span>
              </div>
            </div>
            <p className="qr-label">Web Sitemiz</p>
          </div>
        </div>
      </div>
    </section>
  )
}
