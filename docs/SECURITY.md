# Security audit
## After every task
1. Run `node scripts/security-check.mjs`. Any FAIL blocks the task.
2. Review the changed files for: secrets or personal data, user input handling, new third-party requests or scripts, new dependencies (why, maintained, licence), external links.
3. Log `security: PASS / FAIL / NOT TESTED` in the session log.

## At every phase check
- Inputs: length limits, validation, honeypot, safe error messages.
- Headers in `public/_headers`: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`; after deploy, confirm on the live response.
- CSP allows only what is used (`connect-src` includes `https://api.web3forms.com`).
- Privacy page matches what the site really sends and stores.
- Built files in `dist/` contain nothing private; CV has no address or ID numbers.
- GitHub secret scanning and Dependabot alerts are on (user confirms).

A passing audit lowers risk; it does not prove the site is secure. Never report it as such.
