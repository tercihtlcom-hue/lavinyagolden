import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { ModalProvider } from '@/context/ModalContext'
import WhatsAppButton from '@/components/WhatsAppButton'
import { SITE } from '@/lib/site'
import { buildSchema } from '@/lib/schema'

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin', 'latin-ext'], variable: '--font-playfair', display: 'swap' })

const title = 'Lavinya Golden Ankara | Epilasyon, Hydrafacial, Kirpik Lifting'
const description =
  'Lavinya Golden Ankara, Çankaya Tunalı Hilmi Caddesi’nde: epilasyon, bölgesel incelme, kirpik lifting, Hydrafacial cilt bakımı, dudak renklendirme ve saç vitamini. WhatsApp’tan hemen randevu alın.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s | ${SITE.name}` },
  description,
  applicationName: SITE.name,
  keywords: ['Ankara güzellik merkezi', 'Ankara epilasyon', 'bölgesel incelme Ankara', 'kirpik lifting Ankara', 'Hydrafacial Ankara', 'Hydrafacial cilt bakımı', 'dudak renklendirme Ankara', 'saç vitamini Ankara', 'Lavinya Golden Ankara'],
  alternates: { canonical: '/', languages: { 'tr-TR': '/' } },
  authors: [{ name: SITE.name, url: SITE.url }],
  other: { 'geo.region': 'TR-06', 'geo.placename': 'Ankara', ...(SITE.lat != null && SITE.lng != null ? { 'geo.position': `${SITE.lat};${SITE.lng}`, ICBM: `${SITE.lat}, ${SITE.lng}` } : {}) },
  openGraph: { type: 'website', locale: 'tr_TR', url: SITE.url, siteName: SITE.name, title, description, images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: `${SITE.name} güzellik merkezi` }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  formatDetection: { telephone: true, address: true, email: true },
  category: 'beauty',
  // verification: { google: 'SEARCH_CONSOLE_KODU' },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#040414' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM bilgi dosyası" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM ayrıntılı bilgi" />
        <link rel="me" href={SITE.instagramUrl} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema()) }} />
      </head>
      <body>
        <a href="#home" className="sr-only">İçeriğe geç</a>
        <ModalProvider>{children}</ModalProvider>
        <WhatsAppButton />
      </body>
    </html>
  )
}
