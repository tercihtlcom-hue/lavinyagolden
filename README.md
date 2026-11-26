# Lavinya Golden Ankara — Next.js (App Router, static export)

```bash
npm install
npm run dev      # geliştirme
npm run build    # statik çıktı: out/
```

## Yayına almadan önce (ZORUNLU)
`lib/site.ts` dosyasını doldur: `url` (domain), `whatsapp`, `phone`, `street`, `district`, `lat/lng`, `hours`, `email`.
"XXX" içeren alanlar doldurulana kadar sitede ve schema'da gösterilmez.
Domain için `.env.local` → `NEXT_PUBLIC_SITE_URL=https://alanadin.com`
`public/llms.txt` içindeki domain'i de güncelle.

## SEO / GEO
- Metadata, canonical, Open Graph, Twitter, robots, sitemap, manifest (app/)
- JSON-LD: BeautySalon + WebSite + WebPage + FAQPage (lib/schema.ts)
- Görünür SSS bölümü (schema ile birebir aynı içerik) → components/Faq.tsx
- /llms.txt + AI botlarına açık robots.txt
- Yayın sonrası: Search Console + Google Business Profile + sitemap gönder
