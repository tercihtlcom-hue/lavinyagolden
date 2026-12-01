export const SERVICES = [
  {
    id: 4, slug: 'epilasyon', icon: '🌸', title: 'Epilasyon', color: '#c084fc', glow: 'rgba(192,132,252,0.5)',
    subtitle: 'Pürüzsüz Cilt İçin Kişiye Özel Seanslar',
    shortDesc: 'Ankara’da bölgeye, cilt ve kıl yapınıza göre planlanan epilasyon seansları ile pürüzsüz bir görünüm.',
    detailDesc: 'Epilasyon seansları; uygulanacak bölge, cilt tonu ve kıl yapısı değerlendirilerek planlanır. Seans sayısı ve aralığı kişiden kişiye değiştiği için ilk görüşmede size özel bir plan oluşturulur.',
    stages: ['Ön görüşme ve cilt–kıl yapısı değerlendirmesi', 'Bölgeye uygun seans planı', 'Hijyenik ortamda uygulama', 'Seans sonrası bakım önerileri'],
  },
  {
    id: 2, slug: 'bolgesel-incelme', icon: '💆‍♀️', title: 'Bölgesel İncelme', color: '#fb7185', glow: 'rgba(251,113,133,0.5)',
    subtitle: 'Hedef Bölgelere Özel Vücut Şekillendirme',
    shortDesc: 'Karın, kalça, bacak ve kol gibi bölgeler için kişiye özel bölgesel incelme ve vücut şekillendirme uygulamaları.',
    detailDesc: 'Bölgesel incelme uygulamaları, vücudun hedeflenen bölgelerinde daha sıkı ve toparlanmış bir görünüm için planlanır. Sonuçlar yaşam tarzı, beslenme ve bölgeye göre değişir; uygulama öncesi ihtiyacınız birlikte değerlendirilir.',
    stages: ['Bölge ve hedef belirleme', 'Kişiye özel seans programı', 'Uzman eşliğinde uygulama', 'Düzenli bakım ve yaşam tarzı önerileri'],
  },
  {
    id: 3, slug: 'kirpik-lifting', icon: '👁️', title: 'Kirpik Lifting', color: '#34d399', glow: 'rgba(52,211,153,0.5)',
    subtitle: 'Doğal, Kıvrık ve Belirgin Kirpikler',
    shortDesc: 'Kendi kirpiklerinizi kökten uca kaldıran, rimel sürmeden açık ve kıvrık bir bakış sağlayan kirpik lifting.',
    detailDesc: 'Kirpik lifting, mevcut kirpiklerinizi özel ürünlerle yukarı doğru şekillendirerek daha uzun ve açık görünmesini sağlar. Doğal görünüm isteyenler için tercih edilir; etkisi kirpik büyüme döngüsüne bağlı olarak haftalar boyunca sürer.',
    stages: ['Kirpik yapısının incelenmesi', 'Kaldırma ve şekillendirme', 'Renk ve bakım uygulaması', 'Sonrası için bakım önerileri'],
  },
  {
    id: 1, slug: 'hydrafacial-cilt-bakimi', icon: '✨', title: 'Hydrafacial Cilt Bakımı', color: '#ff6b9d', glow: 'rgba(255,107,157,0.5)',
    subtitle: 'Temizleyen, Nemlendiren, Aydınlatan Bakım',
    shortDesc: 'Derin temizlik, nemlendirme ve ışıltı için Hydrafacial cilt bakımı. Cildiniz daha taze ve canlı görünür.',
    detailDesc: 'Hydrafacial cilt bakımı; temizleme, arındırma ve nemlendirme adımlarını tek seansta birleştiren bir bakım protokolüdür. Cilt tipinize göre serum seçimi yapılır. Düzenli bakımla cildin daha pürüzsüz ve ışıltılı görünmesine destek olur.',
    stages: ['Cilt analizi', 'Derin temizlik ve arındırma', 'Cilt tipine uygun serum desteği', 'Nemlendirme ve koruma'],
  },
  {
    id: 5, slug: 'dudak-renklendirme', icon: '💋', title: 'Dudak Renklendirme', color: '#fbbf24', glow: 'rgba(251,191,36,0.5)',
    subtitle: 'Doğal Tonlu, Canlı Dudak Görünümü',
    shortDesc: 'Dudaklarınıza doğal ve canlı bir ton kazandıran dudak renklendirme uygulaması.',
    detailDesc: 'Dudak renklendirme, dudak renginin daha canlı ve dengeli görünmesi için kişiye uygun tonla yapılan yarı kalıcı bir uygulamadır. Renk seçimi cilt tonunuza ve istediğiniz görünüme göre birlikte belirlenir; iyileşme süreci kişiye göre değişir.',
    stages: ['Ton ve form danışmanlığı', 'Hijyenik hazırlık', 'Uygulama', 'İyileşme sürecinde bakım önerileri'],
  },
  {
    id: 6, slug: 'sac-vitamini', icon: '💇‍♀️', title: 'Saç Vitamini', color: '#22d3ee', glow: 'rgba(34,211,238,0.5)',
    subtitle: 'Yıpranmış Saçlara Güç ve Parlaklık',
    shortDesc: 'Yıpranmış, mat ve cansız saçlar için besleyici saç vitamini bakımı ile daha sağlıklı ve parlak görünüm.',
    detailDesc: 'Saç vitamini bakımı, saç telini ve saç derisini besleyici içeriklerle desteklemeyi amaçlar. Saçın mevcut durumuna göre bakım planlanır; daha güçlü, canlı ve parlak bir görünüm hedeflenir.',
    stages: ['Saç ve saç derisi değerlendirmesi', 'İhtiyaca uygun vitamin bakımı', 'Uygulama', 'Evde bakım önerileri'],
  },
]

export const FAQS = [
  { q: 'Lavinya Golden Ankara’da hangi hizmetler var?', a: 'Epilasyon, bölgesel incelme, kirpik lifting, Hydrafacial cilt bakımı, dudak renklendirme ve saç vitamini hizmetleri sunuyoruz.' },
  { q: 'Randevuyu nasıl alabilirim?', a: 'WhatsApp üzerinden yazarak ya da Instagram hesabımız @lavinyagoldenankara üzerinden mesaj göndererek kolayca randevu alabilirsiniz.' },
  { q: 'Hydrafacial cilt bakımı kimlere uygundur?', a: 'Genel olarak çoğu cilt tipi için uygundur; cildiniz hassassa veya aktif bir cilt rahatsızlığınız varsa randevu öncesinde mutlaka bize bildirin, uygunluğu birlikte değerlendirelim.' },
  { q: 'Epilasyonda kaç seans gerekir?', a: 'Seans sayısı bölgeye, cilt ve kıl yapısına göre değişir. İlk görüşmede size özel bir plan oluşturuyoruz; sonuç konusunda kesin süre ya da oran vaat etmiyoruz.' },
  { q: 'Kirpik lifting ne kadar kalıcıdır?', a: 'Etkisi kirpiklerin doğal büyüme döngüsüne bağlı olarak birkaç hafta sürer. Bakım önerilerimize uyduğunuzda görünüm daha uzun korunur.' },
  { q: 'Dudak renklendirme acıtır mı, iyileşme nasıl olur?', a: 'Hassasiyet kişiden kişiye değişir; iyileşme sürecinde dudakta geçici renk ve kuruluk görülebilir. Uygulama sonrası bakım önerilerini randevuda detaylı anlatıyoruz.' },
  { q: 'Fiyatlar nedir?', a: 'Fiyatlar uygulanacak bölgeye ve seans planına göre değiştiği için güncel fiyat ve kampanyalar için WhatsApp’tan bize yazabilirsiniz.' },
]

export const SERVICE_IMAGES: Record<number, { card: string; insta: string; alt: string }> = {
  1: { card: '/images/hizmet-hydrafacial.webp', insta: '/images/insta-hydrafacial.webp', alt: 'Hydrafacial cihazıyla cilt bakımı yapan uzman' },
  2: { card: '/images/hizmet-bolgesel-incelme.webp', insta: '/images/insta-bolgesel-incelme.webp', alt: 'Karın bölgesine bölgesel incelme cihazı uygulayan uzman' },
  3: { card: '/images/hizmet-kirpik-lifting.webp', insta: '/images/insta-kirpik-lifting.webp', alt: 'Kirpik lifting uygulaması yapan uzman' },
  4: { card: '/images/hizmet-epilasyon.webp', insta: '/images/insta-epilasyon.webp', alt: 'Lazer epilasyon uygulaması yapan uzman' },
  5: { card: '/images/hizmet-dudak-renklendirme.webp', insta: '/images/insta-dudak-renklendirme.webp', alt: 'Dudak renklendirme sonrası dudak görünümü' },
  6: { card: '/images/hizmet-sac-vitamini.webp', insta: '/images/insta-sac-vitamini.webp', alt: 'Saç derisine saç vitamini bakımı uygulayan uzman' },
}