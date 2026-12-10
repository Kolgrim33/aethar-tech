// Bakes the rendered page, absolute URLs and structured data into dist/,
// so crawlers and link previews get full content without running JS.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { render, SITE_URL, COMPANY_LINKEDIN, projects, partnerProjects } from '../dist-ssr/entry-server.js'

// lastmod = date of the last commit, so it only moves when the site really changes.
let lastmod = new Date().toISOString().slice(0, 10)
try {
  lastmod = execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim() || lastmod
} catch {}

const names = projects.map((p) => p.name)
const nameList = `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: 'Aethar Tech',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo-512.png`,
      sameAs: [COMPANY_LINKEDIN],
      description: `Independent technology company and the home of ${nameList}.`,
    },
    {
      '@type': 'WebSite',
      name: 'Aethar Tech',
      url: `${SITE_URL}/`,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#org` },
    },
    {
      '@type': 'ItemList',
      name: 'Apps built by Aethar Tech',
      itemListElement: [...projects, ...partnerProjects].map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          '@id': `${p.url}/#software`,
          name: p.name,
          url: p.url,
          image: `${SITE_URL}${p.icon}`,
          description: p.summary,
          applicationCategory: p.category,
          operatingSystem: p.os,
          creator: { '@id': `${SITE_URL}/#org` },
          ...(p.owner && { publisher: { '@type': 'Organization', name: p.owner } }),
        },
      })),
    },
  ],
}

let html = readFileSync('dist/index.html', 'utf8')
  .replaceAll('__SITE_URL__', SITE_URL)
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
  .replace('</head>', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n</head>`)
writeFileSync('dist/index.html', html)

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><lastmod>${lastmod}</lastmod></url>
</urlset>
`,
)
rmSync('dist-ssr', { recursive: true, force: true })
console.log('prerendered dist/index.html, robots.txt, sitemap.xml')
