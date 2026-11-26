import { SITE, hasPhone, mapsLink } from './site'
import { SERVICES, FAQS } from './data'

const dayMap: Record<string, string> = { Pazartesi: 'Monday', Salı: 'Tuesday', Çarşamba: 'Wednesday', Perşembe: 'Thursday', Cuma: 'Friday', Cumartesi: 'Saturday', Pazar: 'Sunday' }

export function buildSchema() {
  const biz: Record<string, unknown> = {
    '@type': ['BeautySalon', 'LocalBusiness'],
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: SITE.shortName,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/og-image.jpg`,
    logo: `${SITE.url}/icon.svg`,
    priceRange: '₺₺',
    slogan: 'Ankara’da epilasyon, cilt bakımı ve güzellik hizmetleri',
    hasMap: mapsLink,
    knowsAbout: ['Epilasyon', 'Bölgesel incelme', 'Kirpik lifting', 'Hydrafacial cilt bakımı', 'Dudak renklendirme', 'Saç vitamini'],
    contactPoint: hasPhone ? [{ '@type': 'ContactPoint', contactType: 'randevu', telephone: SITE.phone, availableLanguage: 'Turkish', areaServed: 'TR' }] : undefined,
    inLanguage: 'tr-TR',
    sameAs: [SITE.instagramUrl],
    areaServed: [{ '@type': 'City', name: 'Ankara' }, { '@type': 'AdministrativeArea', name: 'Çankaya, Ankara' }],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.district || 'Ankara',
      addressRegion: 'Ankara',
      addressCountry: 'TR',
      ...(SITE.street && { streetAddress: SITE.street }),
      ...(SITE.postalCode && { postalCode: SITE.postalCode }),
    },
    makesOffer: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': `${SITE.url}/#service-${s.slug}`, name: s.title, serviceType: s.title, description: s.detailDesc, areaServed: 'Ankara', provider: { '@id': `${SITE.url}/#business` } },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Güzellik Hizmetleri',
      itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title } })),
    },
  }
  if (hasPhone) biz.telephone = SITE.phone
  if (SITE.email) biz.email = SITE.email
  if (SITE.lat != null && SITE.lng != null) biz.geo = { '@type': 'GeoCoordinates', latitude: SITE.lat, longitude: SITE.lng }
  if (SITE.hours) {
    biz.openingHoursSpecification = SITE.hours
      .filter((h) => h.open !== 'Kapalı')
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[h.day], opens: h.open, closes: h.close }))
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      biz,
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: 'tr-TR', publisher: { '@id': `${SITE.url}/#business` } },
      { '@type': 'WebPage', '@id': `${SITE.url}/#webpage`, url: SITE.url, name: `${SITE.name} | Ankara Güzellik Merkezi`, isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': `${SITE.url}/#business` }, inLanguage: 'tr-TR', dateModified: new Date().toISOString().slice(0, 10), speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-title', '.qf-lead'] } },
      { '@type': 'FAQPage', '@id': `${SITE.url}/#faq`, mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  }
}
