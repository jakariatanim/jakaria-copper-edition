// Usage: node scripts/verify-phase.mjs <0-5>
import { execSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

const phase = Number(process.argv[2])
if (!/^[0-5]$/.test(process.argv[2] ?? '')) { console.error('Give a phase number from 0 to 5'); process.exit(2) }

const read = f => existsSync(f) ? readFileSync(f, 'utf8') : ''
const walk = d => existsSync(d) ? readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p] }) : []
const results = []
const check = (name, ok) => results.push([name, Boolean(ok)])

let built = false
if (existsSync('package.json')) {
  try { execSync('npm run build', { stdio: 'pipe' }); built = true }
  catch (e) { console.error(String(e.stdout ?? '') + String(e.stderr ?? '')) }
}
const src = walk('src').filter(f => /\.(tsx?|css)$/.test(f)).map(read).join('\n') + read('index.html')
const pkg = JSON.parse(read('package.json') || '{}')
const deps = { ...pkg.dependencies, ...pkg.devDependencies }
const slugs = [...read('src/content/projects.ts').matchAll(/slug:\s*['"]([\w-]+)['"]/g)].map(m => m[1])
const jsBudget = () => {
  const refs = [...read('dist/index.html').matchAll(/(?:src|href)="\/?([^"]+\.js)"/g)].map(m => m[1])
  const bytes = refs.reduce((n, f) => n + (existsSync(join('dist', f)) ? gzipSync(readFileSync(join('dist', f))).length : 0), 0)
  return refs.length > 0 && bytes <= 150 * 1024
}

const phases = [
  () => {
    for (const f of ['package.json', 'tsconfig.json', 'index.html']) check(`${f} exists`, existsSync(f))
    check('src/content exists', existsSync('src/content'))
    check('.env is ignored by Git', /\.env/.test(read('.gitignore')))
    check('build passes', built)
  },
  () => {
    for (const id of ['architecture', 'services', 'work', 'stack', 'process', 'about'])
      check(`section #${id}`, new RegExp(`id=["']${id}["']`).test(src))
    check('3-4 projects', slugs.length >= 3 && slugs.length <= 4)
    check('event_id shown', src.includes('event_id'))
  },
  () => {
    check('section #contact', /id=["']contact["']/.test(src))
    check('Web3Forms endpoint', src.includes('api.web3forms.com/submit'))
    check('key from VITE_WEB3FORMS_KEY', src.includes('VITE_WEB3FORMS_KEY'))
    check('honeypot botcheck', src.includes('botcheck'))
    check('dist/404.html', existsSync('dist/404.html'))
    check('dist/privacy/index.html', existsSync('dist/privacy/index.html'))
    check('a page for every project', slugs.length && slugs.every(s => existsSync(`dist/projects/${s}/index.html`)))
  },
  () => {
    check('no placeholders left', !(src + walk('dist').filter(f => f.endsWith('.html')).map(read).join('')).includes('[PLACEHOLDER'))
    for (const f of ['public/_headers', 'public/robots.txt', 'dist/sitemap.xml']) check(f, existsSync(f))
    check('og:image tag', read('dist/index.html').includes('og:image'))
    check('initial JS <= 150KB gzip', jsBudget())
  },
  () => {
    check('motion installed', deps.motion)
    check('no framer-motion or gsap', !deps['framer-motion'] && !deps.gsap)
  },
  () => {
    check('reduced motion handled', src.includes('prefers-reduced-motion'))
    if (phase === 5) check('initial JS still <= 150KB gzip', jsBudget())
  },
]
phases.slice(0, phase + 1).forEach(run => run())
try { execSync('node scripts/security-check.mjs', { stdio: 'pipe' }); check('security check', true) }
catch (e) { console.error(String(e.stdout ?? '')); check('security check', false) }

const failed = results.filter(r => !r[1]).length
const report = [`# Phase ${phase} report`, `Run: ${new Date().toISOString()}`, '', '## Automatic checks',
  ...results.map(([n, ok]) => `- ${ok ? 'PASS' : 'FAIL'}: ${n}`), '', failed ? `Result: ${failed} failed` : 'Result: all automatic checks passed',
  '', '## Manual checks', 'Not yet recorded.', ''].join('\n')
mkdirSync('docs/reports', { recursive: true })
writeFileSync(`docs/reports/phase-${phase}.md`, report)
console.log(report)
process.exit(failed ? 1 : 0)
