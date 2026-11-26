import { FAQS } from '@/lib/data'

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" style={{ minHeight: 'auto' }}>
      <div className="container">
        <div className="section-header reveal active">
          <h2 id="faq-title">Sık Sorulan <span>Sorular</span></h2>
          <div className="line"></div>
          <p>Merak ettikleriniz</p>
        </div>
        <div className="faq-list">
          {FAQS.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
