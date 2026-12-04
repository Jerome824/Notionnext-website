import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import {
  isAllowedPostsOrigin,
  normalizePostsLimit
} from '@/lib/api/postsSecurity'

const CATEGORY_EN_MAP = {
  工作: 'Work',
  生活: 'Life',
  心情随笔: 'Essays'
}

const TAG_EN_MAP = {
  科研: 'Research',
  推荐: 'Featured',
  旅行: 'Travel',
  思考: 'Reflections',
  新闻: 'News',
  看书: 'Reading',
  开发: 'Dev',
  运动: 'Sports',
  金钱: 'Finance',
  健康: 'Health'
}

let postsCache = {
  data: null,
  updatedAt: 0
}

let inFlightLoad = null

const MEMORY_CACHE_TTL_MS = 5 * 60 * 1000
const EDGE_S_MAXAGE_SEC = 600
const EDGE_SWR_SEC = 3600
const BROWSER_MAX_AGE_SEC = 120

function getSharedPostsSnapshot() {
  if (inFlightLoad) return inFlightLoad
  inFlightLoad = loadPublishedPosts()
    .then(loaded => {
      if (loaded) {
        postsCache = {
          data: loaded,
          updatedAt: Date.now()
        }
      }
      return loaded
    })
    .finally(() => {
      inFlightLoad = null
    })
  return inFlightLoad
}

function trimTrailingSlash(url) {
  return String(url || '').replace(/\/+$/, '')
}

function buildPostUrl(baseUrl, post) {
  const rawSlug = String(post?.slug || post?.id || '').replace(/^\/+/, '')
  if (/^https?:\/\//i.test(rawSlug)) return rawSlug
  const encodedPath = rawSlug
    .split('/')
    .filter(Boolean)
    .map(segment => encodeURIComponent(segment))
    .join('/')
  return encodedPath ? `${baseUrl}/${encodedPath}` : baseUrl
}

function getSortableTimestamp(post) {
  if (typeof post?.publishDate === 'number' && !Number.isNaN(post.publishDate)) {
    return post.publishDate
  }
  const dateStr = post?.date?.start_date || post?.publishDay || ''
  const parsed = Date.parse(dateStr)
  return Number.isNaN(parsed) ? 0 : parsed
}

async function loadPublishedPosts() {
  const pageId = String(BLOG.NOTION_PAGE_ID || '')
  const firstEntry = pageId.split(',')[0] || ''
  const targetId = firstEntry.includes(':') ? firstEntry.split(':')[1] : firstEntry

  const siteData = await fetchGlobalAllData({
    from: 'posts-api',
    pageId: targetId,
    locale: BLOG.LANG
  })

  if (!siteData || !Array.isArray(siteData.allPages)) {
    return null
  }

  const baseUrl = trimTrailingSlash(
    siteData?.NOTION_CONFIG?.LINK || siteData?.siteInfo?.link || BLOG.LINK
  )

  const posts = siteData.allPages
    .filter(p => p && p.type === 'Post' && p.status === 'Published')
    .sort((a, b) => getSortableTimestamp(b) - getSortableTimestamp(a))
    .map(post => {
      const category = post.category || ''
      const tags = Array.isArray(post.tags)
        ? post.tags
        : Array.isArray(post.tagItems)
          ? post.tagItems.map(t => t?.name).filter(Boolean)
          : []
      const firstTag = tags[0] || ''
      return {
        title: post.title || '',
        slug: String(post.slug || post.id || '').replace(/^\/+/, ''),
        url: buildPostUrl(baseUrl, post),
        category,
        categoryEn: CATEGORY_EN_MAP[category] || category || 'Essays',
        tags,
        tagsEn: tags.map(t => TAG_EN_MAP[t] || t),
        primaryTagEn: TAG_EN_MAP[firstTag] || firstTag || '',
        summary: post.summary || '',
        date: post.date?.start_date || post.publishDay || '',
        locked: Boolean(post.password)
      }
    })

  return {
    siteUrl: baseUrl,
    total: posts.length,
    posts
  }
}

export default async function handler(req, res) {
  // Ensure global catch-all headers from next.config.js never leak wildcard CORS on this API
  res.removeHeader('Access-Control-Allow-Origin')
  res.removeHeader('Access-Control-Allow-Credentials')
  res.removeHeader('Access-Control-Allow-Methods')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Vary', 'Origin')

  const origin = req.headers?.origin
  if (origin) {
    if (!isAllowedPostsOrigin(origin)) {
      res.setHeader('Cache-Control', 'private, no-store')
      return res.status(403).json({ message: 'Origin not allowed' })
    }
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Access-Control-Max-Age', '86400')
  } else {
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Cache-Control', 'private, no-store')
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  let servedStale = false
  try {
    const isFresh =
      postsCache.data && Date.now() - postsCache.updatedAt < MEMORY_CACHE_TTL_MS
    if (!isFresh) {
      try {
        await getSharedPostsSnapshot()
      } catch (fetchErr) {
        if (!postsCache.data) throw fetchErr
        servedStale = true
        console.warn('[api/posts] serving stale cache after upstream error:', fetchErr?.message || fetchErr)
      }
    }

    if (!postsCache.data) {
      res.setHeader('Cache-Control', 'private, no-store')
      return res.status(503).json({ message: 'Posts feed temporarily unavailable' })
    }

    // Snap limit to two canonical CDN cache keys (6 for blog.html, 200 for topics.html)
    const limit = normalizePostsLimit(req.query.limit)

    const sMaxAge = servedStale ? 60 : EDGE_S_MAXAGE_SEC
    const swr = servedStale ? 600 : EDGE_SWR_SEC
    const cdnHeader = `public, s-maxage=${sMaxAge}, stale-while-revalidate=${swr}`

    res.setHeader(
      'Cache-Control',
      `public, max-age=${BROWSER_MAX_AGE_SEC}, s-maxage=${sMaxAge}, stale-while-revalidate=${swr}`
    )
    res.setHeader('CDN-Cache-Control', cdnHeader)
    res.setHeader('Vercel-CDN-Cache-Control', cdnHeader)
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    if (servedStale) {
      res.setHeader('X-Cache-Fallback', 'stale')
    }

    if (req.method === 'HEAD') {
      return res.status(200).end()
    }

    return res.status(200).json({
      updatedAt: new Date(postsCache.updatedAt).toISOString(),
      siteUrl: postsCache.data.siteUrl,
      total: postsCache.data.total,
      posts: postsCache.data.posts.slice(0, limit)
    })
  } catch (error) {
    console.error('[api/posts] error:', error)
    res.setHeader('Cache-Control', 'private, no-store')
    return res.status(500).json({ message: 'Failed to load posts' })
  }
}
