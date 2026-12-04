import { Client } from '@notionhq/client'
import { createHash } from 'node:crypto'
import { isAllowedPostsOrigin } from '@/lib/api/postsSecurity'
import {
  formatNotionComment,
  getPlainText,
  isPublicComment,
  PUBLIC_COMMENT_STATUS,
  validateCommentPayload
} from '@/lib/plugins/notionComments'

const databaseId = process.env.NOTION_COMMENT_DATABASE_ID
const token = process.env.NOTION_TOKEN
const anonymousMode = process.env.NEXT_PUBLIC_COMMENT_NOTION_ANONYMOUS === 'true'
const requireApproval =
  process.env.NOTION_COMMENT_REQUIRE_APPROVAL === undefined
    ? anonymousMode
    : process.env.NOTION_COMMENT_REQUIRE_APPROVAL === 'true'
const rateWindowMs = 60 * 1000
const rateLimit = Number(process.env.NOTION_COMMENT_RATE_LIMIT || 5)
const ipHits = new Map()

const getClient = () => {
  if (!databaseId || !token) {
    throw new Error('Missing NOTION_COMMENT_DATABASE_ID or NOTION_TOKEN')
  }
  return new Client({ auth: token })
}

const getClientIp = req => {
  const forwardedFor = req.headers['x-forwarded-for']
  return String(
    Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor || ''
  )
    .split(',')[0]
    .trim()
}

const isRateLimited = ip => {
  const now = Date.now()
  const hits = (ipHits.get(ip) || []).filter(time => now - time < rateWindowMs)
  if (hits.length >= rateLimit) {
    ipHits.set(ip, hits)
    return true
  }
  hits.push(now)
  ipHits.set(ip, hits)
  return false
}

const hasProperty = (properties, name, type) =>
  properties[name] && (!type || properties[name].type === type)

const getDatabaseProperties = async notion => {
  const database = await notion.databases.retrieve({ database_id: databaseId })
  return database.properties || {}
}

const hashEmail = email =>
  createHash('sha256').update(email).digest('hex').slice(0, 32)

const fetchComments = async postId => {
  const notion = getClient()
  const comments = []
  let startCursor

  do {
    const response = await notion.databases.query({
      database_id: databaseId,
      start_cursor: startCursor,
      page_size: 100,
      filter: {
        property: 'PostId',
        title: { equals: postId }
      },
      sorts: [{ timestamp: 'created_time', direction: 'ascending' }]
    })
    comments.push(
      ...response.results
        .filter(page => 'properties' in page)
        .map(formatNotionComment)
        .filter(isPublicComment)
    )
    startCursor = response.has_more ? response.next_cursor : undefined
  } while (startCursor)

  return comments
}

const getParentLevel = async (notion, parentId, postId) => {
  if (!parentId) return 0
  const parent = await notion.pages.retrieve({ page_id: parentId })
  if (
    !('properties' in parent) ||
    getPlainText(parent.properties.PostId) !== postId
  ) {
    throw new Error('Invalid parent comment')
  }
  return parent.properties.Level?.type === 'number'
    ? parent.properties.Level.number || 1
    : 1
}

export default async function handler(req, res) {
  const origin = req.headers.origin || ''
  res.setHeader('Vary', 'Origin')
  res.setHeader('X-Content-Type-Options', 'nosniff')

  if (origin && !isAllowedPostsOrigin(origin)) {
    res.setHeader('Cache-Control', 'private, no-store')
    return res.status(403).json({ error: 'Forbidden' })
  }
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin)
  }

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'GET, HEAD, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Cache-Control', 'public, max-age=86400')
    return res.status(204).end()
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    const postId = String(req.query.postId || '').trim()
    if (!postId || postId.length > 200) {
      res.setHeader('Cache-Control', 'private, no-store')
      return res.status(400).json({ error: 'Missing or invalid postId' })
    }
    if (!databaseId || !token) {
      res.setHeader('X-Comments-Configured', 'false')
      res.setHeader('Cache-Control', 'private, no-store')
      return req.method === 'HEAD'
        ? res.status(200).end()
        : res.status(200).json([])
    }
    try {
      const comments = await fetchComments(postId)
      res.setHeader('X-Comments-Configured', 'true')
      res.setHeader(
        'Cache-Control',
        'public, max-age=15, s-maxage=120, stale-while-revalidate=600'
      )
      res.setHeader(
        'CDN-Cache-Control',
        'public, s-maxage=120, stale-while-revalidate=600'
      )
      return req.method === 'HEAD'
        ? res.status(200).end()
        : res.status(200).json(comments)
    } catch (error) {
      console.error('Failed to fetch Notion comments:', error)
      res.setHeader('Cache-Control', 'private, no-store')
      return res.status(500).json({ error: 'Failed to fetch comments' })
    }
  }

  res.setHeader('Cache-Control', 'private, no-store')

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  if (!databaseId || !token) {
    return res.status(503).json({
      error: 'Comments require NOTION_TOKEN setup in Vercel'
    })
  }

  const validation = validateCommentPayload(req.body, {
    anonymous: anonymousMode
  })
  if (!validation.ok) {
    return res.status(400).json({ error: validation.error })
  }

  try {
    const notion = getClient()
    if (validation.spam) {
      return res.status(200).json({ ok: true })
    }

    const ip = getClientIp(req) || 'unknown'
    if (isRateLimited(ip)) {
      return res.status(429).json({ error: 'Too many comments' })
    }

    const properties = await getDatabaseProperties(notion)
    if (requireApproval && !hasProperty(properties, 'Status', 'select')) {
      throw new Error('Comment approval requires a Status select property')
    }
    const { postId, content, author, nickname, parentId } = validation.value
    const level = (await getParentLevel(notion, parentId, postId)) + 1
    const status = requireApproval ? 'Pending' : PUBLIC_COMMENT_STATUS
    const pageProperties = {
      PostId: { title: [{ text: { content: postId } }] },
      ParentId: {
        rich_text: parentId ? [{ text: { content: parentId } }] : []
      },
      Content: { rich_text: [{ text: { content } }] },
      Level: { number: level }
    }

    if (!anonymousMode) {
      pageProperties.Author = { email: author }
      pageProperties.IpAddress = { rich_text: [{ text: { content: ip } }] }
    }
    if (nickname && hasProperty(properties, 'Nickname', 'rich_text')) {
      pageProperties.Nickname = { rich_text: [{ text: { content: nickname } }] }
    }
    if (!anonymousMode && hasProperty(properties, 'EmailHash', 'rich_text')) {
      pageProperties.EmailHash = {
        rich_text: [{ text: { content: hashEmail(author) } }]
      }
    }
    if (hasProperty(properties, 'Status', 'select')) {
      pageProperties.Status = { select: { name: status } }
    }
    if (hasProperty(properties, 'CreatedAt', 'date')) {
      pageProperties.CreatedAt = { date: { start: new Date().toISOString() } }
    }
    if (!anonymousMode && hasProperty(properties, 'UserAgent', 'rich_text')) {
      pageProperties.UserAgent = {
        rich_text: [
          { text: { content: String(req.headers['user-agent'] || '') } }
        ]
      }
    }

    const response = await notion.pages.create({
      parent: { database_id: databaseId },
      properties: pageProperties
    })

    return res.status(200).json({
      comment: formatNotionComment(response),
      pending: requireApproval
    })
  } catch (error) {
    console.error('Failed to create Notion comment:', error)
    return res.status(500).json({ error: 'Failed to create comment' })
  }
}
