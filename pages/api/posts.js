import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'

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

const CACHE_TTL_MS = 60 * 1000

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
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  try {
    const isFresh =
      postsCache.data && Date.now() - postsCache.updatedAt < CACHE_TTL_MS
    if (!isFresh) {
      const loaded = await loadPublishedPosts()
      if (loaded) {
        postsCache = {
          data: loaded,
          updatedAt: Date.now()
        }
      }
    }

    if (!postsCache.data) {
      return res.status(503).json({ message: 'Posts feed temporarily unavailable' })
    }

    const rawLimit = Number.parseInt(String(req.query.limit || '6'), 10)
    const limit = Number.isFinite(rawLimit)
      ? Math.min(Math.max(rawLimit, 1), 200)
      : 6

    res.setHeader(
      'Cache-Control',
      'public, s-maxage=60, stale-while-revalidate=300'
    )
    res.setHeader('Content-Type', 'application/json; charset=utf-8')

    return res.status(200).json({
      updatedAt: new Date(postsCache.updatedAt).toISOString(),
      siteUrl: postsCache.data.siteUrl,
      total: postsCache.data.total,
      posts: postsCache.data.posts.slice(0, limit)
    })
  } catch (error) {
    console.error('[api/posts] error:', error)
    return res.status(500).json({ message: 'Failed to load posts' })
  }
}
