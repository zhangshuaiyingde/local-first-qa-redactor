# Local-First QA Redactor (`qa-redact`)

Zero-dependency JavaScript & CLI sanitizer to strip **JWTs, Bearer tokens, API keys (`sk-...`, `AKIA...`, `ghp_...`), cookies, passwords, emails, and IPs** from console logs, SQL traces, and Chrome DevTools / Playwright `.har` files before attaching them to **GitHub Issues, Jira, or Linear**.

- **100% Offline / Local-First**: Zero cloud uploads, safe for staging & production incident debugging.
- **Browser Extension (1-Click Screenshot + Console + Network Capture)**: [BugSnap QA on Chrome Web Store](https://chromewebstore.google.com/detail/dkdancojobhaojfefbbdohlapmccldpn) · [Official Site (`bugsnapqa.vip`)](https://bugsnapqa.vip/)

---

## Live Zero-Upload Browser Utilities (Free, No Login)

If you prefer an instant offline browser UI without installing a CLI, all **14 local-first QA & developer utilities** run 100% client-side in your tab:

| Category | Free Local-First Web Utility |
| :--- | :--- |
| **Playwright & Network HAR** | [Playwright HAR File Sanitizer (`routeFromHAR` Safe)](https://bugsnapqa.vip/tools/playwright-har-sanitizer.html) · [HAR File Viewer & Sanitizer](https://bugsnapqa.vip/tools/har-viewer.html) · [HTTP Status & CORS Debugger](https://bugsnapqa.vip/tools/http-cors-debugger.html) |
| **Auth & Tokens** | [Local JWT Decoder & Token Redactor](https://bugsnapqa.vip/tools/jwt-decoder.html) · [URL, OAuth Query & Base64 Inspector](https://bugsnapqa.vip/tools/url-query-decoder.html) |
| **Logs & PII** | [Console Log & API Key Redactor](https://bugsnapqa.vip/tools/log-redactor.html) · [Regex Tester & Stack Trace PII Masker](https://bugsnapqa.vip/tools/regex-log-tester.html) |
| **API & Test Repro** | [cURL to Playwright / Fetch / Python Converter](https://bugsnapqa.vip/tools/curl-converter.html) · [Semantic JSON Diff & Payload Compare](https://bugsnapqa.vip/tools/json-diff.html) |
| **Database & Scheduling** | [SQL Formatter & Value Sanitizer](https://bugsnapqa.vip/tools/sql-formatter-redactor.html) · [Cron Expression Explainer & UTC Tester](https://bugsnapqa.vip/tools/cron-expression-explainer.html) · [Unix Epoch & Batch Log Timestamp Converter](https://bugsnapqa.vip/tools/epoch-timestamp-converter.html) |
| **Visual Bug Tickets** | [Screenshot Blur & Step Annotator](https://bugsnapqa.vip/tools/screenshot-redact.html) · [Bug Report Markdown/Jira Generator](https://bugsnapqa.vip/tools/bug-report-generator.html) · [Browser & Viewport Environment Checker](https://bugsnapqa.vip/tools/browser-info.html) |

Full directory: **[https://bugsnapqa.vip/tools/](https://bugsnapqa.vip/tools/)**

---

## Quick CLI Usage

```bash
# Run built-in self-test
node ./bin/qa-redact.js --selftest

# Sanitize a raw console/server log file
node ./bin/qa-redact.js ./app-error.log > ./app-error.safe.log

# Strip Authorization/Cookie headers & postData secrets from a DevTools or Playwright .har capture
node ./bin/qa-redact.js ./network-capture.har > ./network-capture.safe.har
```

## Programmatic ESM Usage

```javascript
import { redactText, sanitizeHarObject } from './src/redactor.js';

const ticketSafeLog = redactText('Error 401: Bearer eyJhbGciOi... for user dev@company.com');
```

---

## Why Local-First Bug Capture?

Most cloud bug-reporting SaaS tools upload full screenshots, session recordings, and raw `.har` payloads (often containing active session cookies and production bearer tokens) to third-party servers while charging `$15–$49/seat/month`.

See architectural comparisons for QA teams migrating away from cloud subscriptions:
- [Bird Eats Bug Alternative (Local-First Migration)](https://bugsnapqa.vip/birdeatsbug-alternative.html)
- [Jam.dev Local-First Comparison](https://bugsnapqa.vip/jam-dev-alternative.html)
- [Loom Alternative for QA & Bug Reporting](https://bugsnapqa.vip/loom-alternative.html)
- [Marker.io Alternative](https://bugsnapqa.vip/marker-io-alternative.html)

## License

MIT
