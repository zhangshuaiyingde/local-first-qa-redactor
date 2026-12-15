/**
 * local-first-qa-redactor
 * Zero-dependency client/CLI sanitizer for console logs, JWTs, SQL logs, and HAR captures.
 * Companion open-source core for https://bugsnapqa.vip
 */

export function redactText(input = '') {
  return String(input)
    // Mask JWTs (eyJ...eyJ...sig) preserving header.payload inspection hint if needed or full token mask
    .replace(/\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g, '[REDACTED_JWT]')
    // Mask Bearer / API keys
    .replace(/\b(Bearer\s+)[A-Za-z0-9._~+/-]+=*/gi, '$1[REDACTED_TOKEN]')
    .replace(/\b(sk-[A-Za-z0-9_-]{16,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,})\b/g, '[REDACTED_API_KEY]')
    // Mask password/secret key-value pairs in JSON or query strings
    .replace(/((?:password|passwd|secret|api_key|apikey|access_token|refresh_token)["']?\s*[:=]\s*["']?)([^"',&\s}]+)/gi, '$1[REDACTED]')
    // Mask email addresses
    .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '[REDACTED_EMAIL]')
    // Mask IPv4 addresses (excluding localhost 127.0.0.1)
    .replace(/\b(?!127\.0\.0\.1\b)(?:\d{1,3}\.){3}\d{1,3}\b/g, '[REDACTED_IP]');
}

export function sanitizeHarObject(harJson) {
  const clone = structuredClone(harJson);
  const sensitiveHeaders = new Set(['authorization', 'cookie', 'set-cookie', 'x-api-key', 'proxy-authorization']);
  const entries = clone?.log?.entries || [];
  for (const entry of entries) {
    for (const msg of [entry.request, entry.response]) {
      if (!msg) continue;
      if (Array.isArray(msg.headers)) {
        for (const h of msg.headers) {
          if (sensitiveHeaders.has(String(h.name || '').toLowerCase())) {
            h.value = '[REDACTED_HEADER]';
          }
        }
      }
      if (Array.isArray(msg.cookies)) {
        for (const c of msg.cookies) {
          c.value = '[REDACTED_COOKIE]';
        }
      }
      if (msg.postData?.text) {
        msg.postData.text = redactText(msg.postData.text);
      }
    }
  }
  return clone;
}
