export const EXACT_ALLOWED_ORIGINS = new Set([
  'https://jeromelau.vercel.app',
  'https://jeromesan.vercel.app',
  'https://jeromesan-website.vercel.app',
  'https://jerome824.vercel.app',
  'https://notionnext-website.vercel.app',
  'https://jeromelau.loc.cc',
  'https://www.jeromelau.loc.cc',
  'https://blog.jeromelau.loc.cc'
])

export const PREVIEW_ORIGIN_RE =
  /^https:\/\/(?:jeromelau|jeromesan|jeromeblog)-[a-z0-9-]+-jerome-laus-projects\.vercel\.app$/

export const LOCAL_DEV_ORIGIN_RE =
  /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d{1,5})?$/

export function isAllowedPostsOrigin(origin) {
  if (!origin || typeof origin !== 'string') return false
  if (EXACT_ALLOWED_ORIGINS.has(origin)) return true
  if (PREVIEW_ORIGIN_RE.test(origin)) return true
  if (LOCAL_DEV_ORIGIN_RE.test(origin)) return true
  return false
}

/**
 * Snap incoming limit values onto two canonical Edge cache buckets (6 or 200)
 * so callers cannot fragment the CDN cache with arbitrary query integers.
 */
export function normalizePostsLimit(rawLimit) {
  const parsed = Number.parseInt(String(rawLimit ?? '6'), 10)
  return !Number.isFinite(parsed) || parsed <= 6 ? 6 : 200
}
