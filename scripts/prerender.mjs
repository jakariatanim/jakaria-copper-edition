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
const siteName = fullNameMatch ? fullNameMatch[1] : '[PLACEHOLDER: Full Name]'

const escapeAttr = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const renderRoute = ({ routePath, title, description, outFile }) => {
  const safeTitle = escapeAttr(title)
  const safeDesc = escapeAttr(description)
  const metaTags = [
    `<meta name="description" content="${safeDesc}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:url" content="${escapeAttr(routePath)}" />`,
  ].join('\n    ')

  const html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>\n    ${metaTags}`)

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
  renderRoute({
    routePath: `/projects/${slug}`,
    title: `${title} — ${siteName}`,
    description: summary,
    outFile: `projects/${slug}/index.html`,
  })
})

console.log(
  `Pre-rendered index.html, privacy/index.html, 404.html, and ${slugMatches.length} project pages.`,
)
