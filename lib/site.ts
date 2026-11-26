// ⚠️ TÜM İŞLETME BİLGİLERİ BURADAN YÖNETİLİR. "XXX" içeren alanlar doldurulana kadar
// sitede ve schema'da gösterilmez (yanlış bilgi yayına çıkmasın diye).
export const SITE = {
  name: 'Lavinya Golden Ankara',
  shortName: 'Lavinya Golden',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lavinyagolden.com.tr').replace(/\/$/, ''), // TODO: gerçek domain
  city: 'Ankara',
  instagramHandle: 'lavinyagoldenankara',
  instagramUrl: 'https://www.instagram.com/lavinyagoldenankara/',
  whatsapp: '905527394624', // Google profilindeki numara; WhatsApp bu numarada aktif mi kontrol et
  phone: '+90 552 739 46 24',
  email: '', // TODO (opsiyonel)
  street: 'Remzi Oğuz Arık Mah. Tunalı Hilmi Cd. Tunca Apt. No:90 Kat:6 D:17',
  district: 'Çankaya',
  postalCode: '06680',
  lat: 39.9051043 as number | null, // Google Maps görünüm merkezinden alındı (yaklaşık)
  lng: 32.8604147 as number | null,
  hours: [
    { day: 'Pazartesi', open: '09:30', close: '19:30' },
    { day: 'Salı', open: '09:30', close: '19:30' },
    { day: 'Çarşamba', open: '09:30', close: '19:30' },
    { day: 'Perşembe', open: '09:30', close: '19:30' },
    { day: 'Cuma', open: '09:30', close: '19:30' },
    { day: 'Cumartesi', open: '09:30', close: '19:30' },
    { day: 'Pazar', open: '09:30', close: '19:30' },
  ] as null | { day: string; open: string; close: string }[],
  description:
    "Ankara'da epilasyon, bölgesel incelme, kirpik lifting, Hydrafacial cilt bakımı, dudak renklendirme ve saç vitamini hizmetleri sunan güzellik merkezi.",
}

export const hasWhatsapp = !/X/.test(SITE.whatsapp)
export const hasPhone = !/X/.test(SITE.phone)
export const waLink = (text = 'Merhaba, randevu ve fiyat bilgisi almak istiyorum.') =>
  hasWhatsapp
    ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
    : SITE.instagramUrl
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SITE.name} ${SITE.street} ${SITE.district} Ankara`.replace(/\s+/g, ' ').trim()
)}`
