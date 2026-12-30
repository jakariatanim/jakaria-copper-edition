import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const distDir = 'dist'
const baseHtmlPath = join(distDir, 'index.html')

if (!existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.')
  process.exit(1)
}

const baseHtml = readFileSync(baseHtmlPath, 'utf8')
const projectsSource = readFileSync('src/content/projects.ts', 'utf8')
const profileSource = readFileSync('src/content/profile.ts', 'utf8')

const fullNameMatch = profileSource.match(/fullName:\s*['"]([^'"]+)['"]/)
const siteName = fullNameMatch ? fullNameMatch[1] : 'Jakaria Tanim'

const domainMatch = profileSource.match(/domain:\s*['"]([^'"]+)['"]/)
const rawDomain = domainMatch?.[1] ?? ''
const hasRealDomain = /^https?:\/\//.test(rawDomain)
const baseUrl = hasRealDomain ? rawDomain.replace(/\/$/, '') : ''

const escapeAttr = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const personJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteName,
  jobTitle: 'Full-Stack Web Developer',
  email: 'mailto:jakaria.learn@gmail.com',
  sameAs: [
    'https://github.com/jakariatanim',
    'https://www.linkedin.com/in/jakaria-tanim/',
  ],
  ...(baseUrl ? { url: baseUrl } : {}),
})

const routesForSitemap = ['/', '/privacy']

const renderRoute = ({ routePath, title, description, outFile, includePersonLd = false }) => {
  const safeTitle = escapeAttr(title)
  const safeDesc = escapeAttr(description)
  const canonicalUrl = baseUrl ? `${baseUrl}${routePath === '/' ? '' : routePath}` : routePath
  const ogImageUrl = baseUrl ? `${baseUrl}/og-image.svg` : '/og-image.svg'

  const tags = [
    `<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3" />`,
    `<meta name="description" content="${safeDesc}" />`,
    baseUrl ? `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    includePersonLd
      ? `<script type="application/ld+json">${personJsonLd}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ')

  const html = baseHtml.replace(
    /<title>.*?<\/title>/,
    `<title>${safeTitle}</title>\n    ${tags}`,
  )

  const targetDir = outFile.includes('/') ? outFile.slice(0, outFile.lastIndexOf('/')) : ''
  if (targetDir) mkdirSync(join(distDir, targetDir), { recursive: true })
  writeFileSync(join(distDir, outFile), html)
}

// Home route
renderRoute({
  routePath: '/',
  title: `${siteName} — Full-Stack Developer`,
  description:
    'Full-stack web developer building modern web applications, APIs, business automation, and Meta conversion tracking.',
  outFile: 'index.html',
  includePersonLd: true,
})

// Privacy route
renderRoute({
  routePath: '/privacy',
  title: `Privacy Policy — ${siteName}`,
  description:
    'How contact form submissions are processed, stored, retained, and deleted.',
  outFile: 'privacy/index.html',
})

// 404 route
renderRoute({
  routePath: '/404',
  title: `404 Not Found — ${siteName}`,
  description: 'The requested page could not be found.',
  outFile: '404.html',
})

// Project case study routes
const slugMatches = [...projectsSource.matchAll(/slug:\s*['"]([\w-]+)['"]/g)]
const titleMatches = [...projectsSource.matchAll(/title:\s*['"]([^'"]+)['"]/g)]
const summaryMatches = [...projectsSource.matchAll(/summary:\s*['"]([^'"]+)['"]/g)]

slugMatches.forEach((match, index) => {
  const slug = match[1]
  const title = titleMatches[index]?.[1] ?? slug
  const summary = summaryMatches[index]?.[1] ?? `Case study for ${title}`
  const routePath = `/projects/${slug}`
  routesForSitemap.push(routePath)
  renderRoute({
    routePath,
    title: `${title} — ${siteName}`,
    description: summary,
    outFile: `projects/${slug}/index.html`,
  })
})

// Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const sitemapEntries = routesForSitemap
  .map((route) => {
    const loc = baseUrl ? `${baseUrl}${route === '/' ? '/' : route}` : route
    return `  <url>\n    <loc>${escapeAttr(loc)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
  })
  .join('\n')

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`
writeFileSync(join(distDir, 'sitemap.xml'), sitemapXml)

console.log(
  `Pre-rendered index.html, privacy/index.html, 404.html, sitemap.xml, and ${slugMatches.length} project pages.`,
)
