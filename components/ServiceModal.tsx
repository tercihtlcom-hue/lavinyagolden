'use client'
import { useEffect } from 'react'
import { useModal } from '@/context/ModalContext'
import { SERVICES, SERVICE_IMAGES } from '@/lib/data'
import { waLink } from '@/lib/site'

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
        backgroundImage: `linear-gradient(180deg, rgba(4,4,20,0.88) 0%, rgba(4,4,20,0.95) 100%), url("${SERVICE_IMAGES[s.id].card}")`,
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
