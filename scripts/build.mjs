import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, loadEnv } from 'vite'
import { business } from '../src/business.js'

const title = 'Sri Mobile India | Mobile Shop in Muzaffarpur, Bihar'
const description = 'Visit Sri Mobile India at Panitanki Chowk, Mithanpura, Muzaffarpur. Explore iPhone and Samsung lineups, laptops and mobile accessories. Call to check availability.'
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]))
const meta = (type, name, value) => `<meta ${type}="${name}" content="${escapeHtml(value)}">`

const directory = await mkdtemp(join(tmpdir(), 'sri-mobile-prerender-'))
try {
  await build({ build: { manifest: true } })
  await build({
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: directory,
      emptyOutDir: false,
      copyPublicDir: false,
      rolldownOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
    // Resolve SSR dependencies from the temporary output using the project build.
    ssr: { noExternal: true },
  })

  const { render } = await import(pathToFileURL(join(directory, 'entry-server.mjs')).href)
  const html = await readFile('dist/index.html', 'utf8')
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
  const image = new URL(manifest['src/media/hero.webp'].file, business.url).href
  const imageAlt = 'Two flagship smartphones and a laptop in blue studio lighting'
  const sitemap = new URL('sitemap.xml', business.url).href
  const token = loadEnv('production', process.cwd(), 'GOOGLE_SITE_VERIFICATION').GOOGLE_SITE_VERIFICATION?.trim()

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['ElectronicsStore', 'LocalBusiness'],
        '@id': business.url + '#showroom',
        name: business.name,
        alternateName: 'Srimobileindia',
        description,
        url: business.url,
        image,
        telephone: business.phone,
        address: business.address,
        geo: { '@type': 'GeoCoordinates', latitude: business.latitude, longitude: business.longitude },
        hasMap: business.maps,
      },
      {
        '@type': 'WebSite',
        '@id': business.url + '#website',
        url: business.url,
        name: business.name,
        alternateName: 'Srimobileindia',
        inLanguage: 'en-IN',
        publisher: { '@id': business.url + '#showroom' },
      },
    ],
  }
  const metadata = [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    `<link rel="canonical" href="${escapeHtml(business.url)}">`,
    meta('name', 'robots', 'index, follow, max-image-preview:large'),
    ...Object.entries({
      type: 'website', url: business.url, site_name: business.name, locale: 'en_IN',
      title, description, image, 'image:alt': imageAlt, 'image:width': '1536', 'image:height': '1024',
    }).map(([key, value]) => meta('property', `og:${key}`, value)),
    ...Object.entries({
      card: 'summary_large_image', title, description, image, 'image:alt': imageAlt,
    }).map(([key, value]) => meta('name', `twitter:${key}`, value)),
    token && meta('name', 'google-site-verification', token),
    `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`,
  ].filter(Boolean).join('\n')

  await Promise.all([
    writeFile('dist/index.html', html
      .replace('<title>Sri Mobile India</title>', () => metadata)
      .replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${render()}</div>`)),
    writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeHtml(business.url)}</loc></url>\n</urlset>\n`),
    writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`),
  ])
  await rm('dist/.vite/manifest.json')
  console.log('Prerendered the homepage and generated SEO metadata, sitemap.xml and robots.txt.')
} finally {
  await rm(directory, { recursive: true, force: true })
}
