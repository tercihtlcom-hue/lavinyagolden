'use client'
import { useEffect } from 'react'
import { useModal } from '@/context/ModalContext'
import { SERVICES } from '@/lib/data'
import { waLink } from '@/lib/site'

const bgImages: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&h=800&fit=crop",
  2: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&h=800&fit=crop",
  3: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='%230b3b34'/%3E%3C/svg%3E",
  4: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&h=800&fit=crop",
  5: "/images/dudak-renklendirme.webp",
  6: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=800&fit=crop",
}

export default function ServiceModal() {
  const { isOpen, activeService, closeModal } = useModal()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKey)
      return () => document.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, closeModal])

  if (!isOpen || !activeService) return null

  const s = SERVICES.find(x => x.id === activeService)
  if (!s) return null

  return (
    <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal() }}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-label={s.title} style={{
        backgroundImage: `linear-gradient(180deg, rgba(4,4,20,0.88) 0%, rgba(4,4,20,0.95) 100%), url("${bgImages[s.id]}")`,
        backgroundSize: 'cover',
        backgroundPosition: s.id === 5 ? '72% 50%' : 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <button className="modal-close" aria-label="Kapat" onClick={closeModal}>×</button>
        <div>
          <div className="modal-header">
            <h2>{s.title}</h2>
            <p className="modal-sub">{s.subtitle}</p>
            <div className="modal-divider"></div>
          </div>
          <div className="modal-section">
            <h4>Hakkında</h4>
            <p>{s.detailDesc}</p>
          </div>
          <div className="modal-section">
            <a href={waLink(`Merhaba, ${s.title} hakkında bilgi ve randevu almak istiyorum.`)} target="_blank" rel="noopener noreferrer" className="hero-cta">{s.title} için Randevu Al</a>
          </div>
          <div className="modal-section">
            <h4>Süreç</h4>
            <ul>
              {s.stages.map((st, i) => <li key={i}>{st}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
