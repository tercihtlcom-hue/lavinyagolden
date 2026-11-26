import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
export const dynamic = 'force-static'

const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }, ...AI_BOTS.map((b) => ({ userAgent: b, allow: '/' }))],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}
