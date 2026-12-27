// Usage: node scripts/security-check.mjs   (run after every task)
import { execSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const skip = new Set(['node_modules', '.git', '.agents', 'scripts', 'docs'])
const walk = d => readdirSync(d).flatMap(n => {
  if (skip.has(n)) return []
  const p = join(d, n)
  return statSync(p).isDirectory() ? walk(p) : [p]
})
const files = walk('.').filter(f => /\.(tsx?|jsx?|mjs|json|html|toml|ya?ml|env.*|txt)$|(^|[\\/])(\.env[^\\/]*|_headers)$/.test(f) && !f.endsWith('package-lock.json'))
const source = files.filter(f => !f.startsWith('dist') && !/(^|[\\/])\.env/.test(f))
const hits = (list, re) => list.filter(f => re.test(readFileSync(f, 'utf8')))
let failed = 0
const check = (name, bad) => {
  console.log(`${bad.length ? 'FAIL' : 'PASS'}: ${name}${bad.length ? ' -> ' + bad.join(', ') : ''}`)
  if (bad.length) failed++
}

// .env is expected locally, so secrets are searched in source and in the built site
check('no secrets in source or dist', hits(files.filter(f => !/(^|[\\/])\.env/.test(f)),
  /-----BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{40,}|sk-[A-Za-z0-9_-]{32,}|EAA[A-Za-z0-9]{60,}|\b\d{8,10}:[A-Za-z0-9_-]{35}\b/))
check('no eval or raw HTML injection', hits(source.filter(f => /\.[tj]sx?$/.test(f)), /\beval\(|new Function\(|dangerouslySetInnerHTML|\.innerHTML\s*=/))
check('target=_blank has rel=noopener', source.filter(f => /\.(tsx|jsx|html)$/.test(f) &&
  (readFileSync(f, 'utf8').match(/<a\b(?:=>|[^>])*>/g) ?? []).some(a => a.includes('_blank') && !a.includes('noopener'))))
check('no insecure http:// links', hits(source.filter(f => /\.(tsx?|jsx?|html)$/.test(f)), /["']http:\/\/(?!localhost|127\.0\.0\.1|www\.w3\.org|www\.sitemaps\.org)/))

let tracked = ''
try { tracked = execSync('git ls-files', { stdio: 'pipe' }).toString() } catch { console.log('NOT TESTED: tracked files (no Git repository yet)') }
check('no .env file tracked by Git', tracked.split('\n').filter(f => /(^|\/)\.env(?!\.example)/.test(f)))

if (existsSync('package-lock.json')) {
  let ok = true
  try { execSync('npm audit --audit-level=high', { stdio: 'pipe' }) } catch { ok = false }
  check('npm audit: no high or critical (also fails if audit cannot run)', ok ? [] : ['run npm audit'])
} else console.log('NOT TESTED: npm audit (no package-lock.json yet)')

process.exit(failed ? 1 : 0)
