import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { appUrls, pages, siteUrl, type PageSeo } from './src/config/seo'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Eternivity', alternateName: 'eternivity.com', url: `${siteUrl}/`, publisher: { '@id': `${siteUrl}/#organization` } },
    { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'Eternivity', url: `${siteUrl}/`, logo: `${siteUrl}/og.png` },
  ],
}

function head(path: string, page: PageSeo) {
  const url = siteUrl + path
  const title = escape(page.title)
  const description = escape(page.description)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    page.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Eternivity" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og.png" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(path === '/' ? [`<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`] : []),
  ].join('\n    ')
}

/** Gives every page its own HTML file (about.html is served at /about), so its title and address are right before any script runs. */
function seo(): Plugin {
  const marker = '<!--seo-->'
  return {
    name: 'eternivity-seo',
    transformIndexHtml: { order: 'pre', handler: (html, ctx) => (ctx.server ? html.replace(marker, head('/', pages['/'])) : html) },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset') throw new Error('index.html is missing from the build')
        const template = String(index.source)
        if (!template.includes(marker)) throw new Error(`index.html has no ${marker}`)
        for (const [path, page] of Object.entries(pages)) {
          const source = template.replace(marker, () => head(path, page))
          if (path === '/') index.source = source
          else this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source })
        }
        const urls = [...Object.keys(pages).filter((p) => !pages[p].noindex).map((p) => siteUrl + p), ...appUrls]
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
        })
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), seo()],
  server: {
    port: 5175
  }
})
