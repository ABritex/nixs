import { createFileRoute } from '@tanstack/react-router'
import { SITE_URL } from '#/lib/seo'

type SitemapEntry = {
  path: string
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority: number
  lastmod?: string
}

const STATIC_ROUTES: SitemapEntry[] = [
  { path: '/', changefreq: 'weekly', priority: 1.0, lastmod: '2026-04-11' },
  { path: '/show-case', changefreq: 'weekly', priority: 0.9, lastmod: '2026-04-11' },
  { path: '/articles', changefreq: 'weekly', priority: 0.8, lastmod: '2026-04-11' },
  { path: '/articles/dev-journey', changefreq: 'monthly', priority: 0.7, lastmod: '2026-04-11' },
  { path: '/contact-me', changefreq: 'monthly', priority: 0.7, lastmod: '2026-04-11' },
]

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${STATIC_ROUTES.map(
  (route) => `  <url>
    <loc>${SITE_URL}${route.path}</loc>${route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : ''}
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`,
).join('\n')}
</urlset>`

        return new Response(sitemap, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
          },
        })
      },
    },
  },
})
