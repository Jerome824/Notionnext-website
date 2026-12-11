import { buildCommentTree, countReplies } from '@/lib/plugins/notionComments'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const ROOT_PAGE_SIZE = 10
const REPLY_PAGE_SIZE = 2
const anonymousMode = process.env.NEXT_PUBLIC_COMMENT_NOTION_ANONYMOUS === 'true'

const formatTime = value => {
  const date = new Date(value)
  const diff = Date.now() - date.getTime()
  if (Number.isNaN(diff)) return ''
  if (diff < 60 * 1000) return 'Just now · 刚刚'
  if (diff < 60 * 60 * 1000) {
    const mins = Math.floor(diff / 60000)
    return `${mins}m ago · ${mins} 分钟前`
  }
  if (diff < 24 * 60 * 60 * 1000) {
    const hours = Math.floor(diff / 3600000)
    return `${hours}h ago · ${hours} 小时前`
  }
  return date.toLocaleDateString()
}

const getInitial = name => (name || '?').trim().slice(0, 1).toUpperCase()

const NotionComments = ({ postId }) => {
  const [comments, setComments] = useState([])
  const [content, setContent] = useState('')
  const [author, setAuthor] = useState('')
  const [nickname, setNickname] = useState('')
  const [website, setWebsite] = useState('')
  const [replyTo, setReplyTo] = useState('')
  const [expandedReplies, setExpandedReplies] = useState({})
  const [visibleReplyCounts, setVisibleReplyCounts] = useState({})
  const [visibleRootCount, setVisibleRootCount] = useState(ROOT_PAGE_SIZE)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [configured, setConfigured] = useState(true)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const contentRef = useRef(null)

  const loadComments = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(
        `/api/notion-comments?postId=${encodeURIComponent(postId)}`
      )
      setConfigured(response.headers.get('X-Comments-Configured') !== 'false')
      if (!response.ok) throw new Error('Failed to load comments')
      setComments(await response.json())
    } catch (err) {
      setError('Failed to load comments · 评论加载失败，请重试')
    } finally {
      setLoading(false)
    }
  }, [postId])

  useEffect(() => {
    if (!postId) return
    void loadComments()
  }, [loadComments, postId])

  const commentTree = useMemo(() => buildCommentTree(comments), [comments])
  const visibleRoots = commentTree.slice(0, visibleRootCount)
  const replyTarget = comments.find(comment => comment.id === replyTo)

  const submitComment = async event => {
    event.preventDefault()
    if (!content.trim() || (!anonymousMode && !author.trim()) || submitting) {
      return
    }

    setSubmitting(true)
    setError('')
    setNotice('')
    try {
      const response = await fetch('/api/notion-comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId,
          content,
          ...(anonymousMode ? {} : { author }),
          nickname,
          parentId: replyTo,
          website
        })
      })
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Too many requests · 提交过于频繁，请稍后再试')
        }
        if (response.status === 503) {
          setConfigured(false)
          throw new Error(
            'Comments require NOTION_TOKEN setup · 评论功能需先配置 NOTION_TOKEN'
          )
        }
        const errBody = await response.json().catch(() => null)
        throw new Error(
          errBody?.error || 'Failed to submit comment · 评论提交失败，请稍后重试'
        )
      }
      const result = await response.json()
      setContent('')
      setReplyTo('')
      setNotice(
        result.pending
          ? 'Submitted for review · 评论已提交，审核通过后展示。'
          : 'Comment posted · 评论已发布。'
      )
      if (replyTo) {
        setExpandedReplies(current => ({ ...current, [replyTo]: true }))
      }
      await loadComments()
    } catch (err) {
      setError(err?.message || 'Failed to submit comment · 评论提交失败，请稍后重试')
    } finally {
      setSubmitting(false)
    }
  }

  const startReply = comment => {
    setReplyTo(comment.id)
    setExpandedReplies(current => ({ ...current, [comment.id]: true }))
    setVisibleReplyCounts(current => ({
      ...current,
      [comment.id]: current[comment.id] || REPLY_PAGE_SIZE
    }))
    contentRef.current?.focus()
  }

  const toggleReplies = commentId => {
    setExpandedReplies(current => ({
      ...current,
      [commentId]: !current[commentId]
    }))
    setVisibleReplyCounts(current => ({
      ...current,
      [commentId]: current[commentId] || REPLY_PAGE_SIZE
    }))
  }

  const showMoreReplies = commentId => {
    setVisibleReplyCounts(current => ({
      ...current,
      [commentId]: (current[commentId] || REPLY_PAGE_SIZE) + REPLY_PAGE_SIZE
    }))
  }

  const renderComment = (comment, level = 0) => {
    const replies = comment.children || []
    const hasReplies = replies.length > 0
    const repliesOpen = expandedReplies[comment.id] || level > 0
    const replyCount = countReplies(comment)
    const visibleReplyCount = visibleReplyCounts[comment.id] || REPLY_PAGE_SIZE
    const visibleReplies =
      level === 0 ? replies.slice(0, visibleReplyCount) : replies

    return (
      <article
        key={comment.id}
        className={`flex gap-3 border-gray-200 py-4 dark:border-gray-700 ${
          level === 0 ? 'border-b' : 'border-l pl-3 sm:pl-4'
        }`}
      >
        <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple-700 text-sm font-semibold text-white dark:bg-brand-purple-600 dark:text-white'>
          {getInitial(comment.author)}
        </div>
        <div className='min-w-0 flex-1'>
          <header className='flex flex-wrap items-center gap-2 text-sm'>
            <span className='font-medium text-gray-900 dark:text-gray-100'>
              {comment.author}
            </span>
            <time className='text-gray-500 dark:text-gray-400'>
              {formatTime(comment.createdTime)}
            </time>
          </header>

          <p className='mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-gray-800 dark:text-gray-200'>
            {comment.content}
          </p>

          <div className='mt-2 flex flex-wrap items-center gap-3 text-sm'>
            <button
              type='button'
              className='text-brand-purple-700 hover:text-brand-purple-800 hover:underline active:scale-[0.98] transition-transform dark:text-brand-dark-purple dark:hover:text-brand-dark-gold'
              onClick={() => startReply(comment)}
            >
              Reply · 回复
            </button>

            {hasReplies && level === 0 && (
              <button
                type='button'
                className='text-gray-600 hover:underline dark:text-gray-300'
                onClick={() => toggleReplies(comment.id)}
              >
                {repliesOpen
                  ? 'Hide replies · 收起回复'
                  : `View ${replyCount} ${replyCount === 1 ? 'reply' : 'replies'} · 查看 ${replyCount} 条回复`}
              </button>
            )}
          </div>

          {hasReplies && repliesOpen && (
            <div className='mt-3 space-y-1'>
              {visibleReplies.map(child => renderComment(child, level + 1))}
              {level === 0 && visibleReplyCount < replies.length && (
                <button
                  type='button'
                  className='ml-12 text-sm text-gray-600 hover:underline dark:text-gray-300'
                  onClick={() => showMoreReplies(comment.id)}
                >
                  Show more replies · 展开更多回复
                </button>
              )}
            </div>
          )}
        </div>
      </article>
    )
  }

  return (
    <div className='space-y-5'>
      <section className='rounded-lg border border-brand-line bg-brand-surface p-4 shadow-brand-sm dark:border-brand-dark-line dark:bg-brand-dark-surface/80'>
        <div className='mb-3 flex items-center justify-between gap-3'>
          <h3 className='text-base font-semibold text-gray-900 dark:text-gray-100'>
            Comments · 留言
          </h3>
          <span className='text-sm text-gray-500 dark:text-gray-400'>
            {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
          </span>
        </div>

        {!configured && (
          <div className='mb-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-200'>
            Comments backend is awaiting NOTION_TOKEN setup in Vercel · 评论存储正在等待配置 NOTION_TOKEN，提交暂不可用。
          </div>
        )}

        {replyTarget && (
          <div className='mb-3 flex items-center justify-between gap-3 rounded-md bg-gray-100 px-3 py-2 text-sm dark:bg-gray-800'>
            <span className='truncate'>Replying to · 正在回复 @{replyTarget.author}</span>
            <button
              type='button'
              className='shrink-0 text-gray-600 hover:underline dark:text-gray-300'
              onClick={() => setReplyTo('')}
            >
              Cancel · 取消
            </button>
          </div>
        )}

        <form
          className='space-y-3'
          onSubmit={event => {
            void submitComment(event)
          }}
        >
          <textarea
            ref={contentRef}
            className='w-full rounded-md border border-brand-line bg-transparent p-3 text-sm outline-none transition-colors focus:border-brand-purple-700 focus:ring-2 focus:ring-brand-purple-700/15 dark:border-brand-dark-line dark:focus:border-brand-dark-purple dark:focus:ring-brand-dark-purple/25'
            maxLength={2000}
            onChange={event => setContent(event.target.value)}
            placeholder={
              replyTarget
                ? 'Write a reply... · 写下回复...'
                : 'Write a comment... · 写下你的评论...'
            }
            required
            rows={4}
            value={content}
          />
          <input
            aria-hidden='true'
            autoComplete='off'
            className='hidden'
            onChange={event => setWebsite(event.target.value)}
            tabIndex={-1}
            value={website}
          />
          <div
            className={`grid gap-2 ${
              anonymousMode ? 'sm:grid-cols-[1fr_auto]' : 'sm:grid-cols-[1fr_1fr_auto]'
            }`}
          >
            <input
              className='min-w-0 rounded-md border border-brand-line bg-transparent p-2 text-sm outline-none transition-colors focus:border-brand-purple-700 focus:ring-2 focus:ring-brand-purple-700/15 dark:border-brand-dark-line dark:focus:border-brand-dark-purple dark:focus:ring-brand-dark-purple/25'
              maxLength={40}
              onChange={event => setNickname(event.target.value)}
              placeholder='Nickname · 昵称'
              value={nickname}
            />
            {!anonymousMode && (
              <input
                className='min-w-0 rounded-md border border-brand-line bg-transparent p-2 text-sm outline-none transition-colors focus:border-brand-purple-700 focus:ring-2 focus:ring-brand-purple-700/15 dark:border-brand-dark-line dark:focus:border-brand-dark-purple dark:focus:ring-brand-dark-purple/25'
                maxLength={254}
                onChange={event => setAuthor(event.target.value)}
                placeholder='Email (kept private) · 邮箱（不会公开）'
                required
                type='email'
                value={author}
              />
            )}
            <button
              type='submit'
              className='rounded-md bg-brand-purple-700 px-4 py-2 text-sm font-medium text-white shadow-brand-sm transition-all duration-150 hover:bg-brand-purple-800 hover:text-brand-gold active:bg-brand-purple-900 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-brand-purple-600 dark:hover:bg-brand-purple-700 dark:hover:text-brand-dark-gold'
              disabled={submitting}
            >
              {submitting
                ? 'Submitting... · 提交中...'
                : replyTarget
                  ? 'Reply · 回复'
                  : 'Submit · 提交评论'}
            </button>
          </div>
        </form>
      </section>

      {notice && (
        <div className='rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-200'>
          {notice}
        </div>
      )}

      {error && (
        <div role='alert' className='flex items-center justify-between gap-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200'>
          <span className='inline-flex items-center gap-2'>
            <svg className='h-4 w-4 shrink-0' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><circle cx='12' cy='12' r='10'/><line x1='12' y1='8' x2='12' y2='12'/><line x1='12' y1='16' x2='12.01' y2='16'/></svg>
            <span>{error}</span>
          </span>
          <button
            type='button'
            className='underline'
            onClick={() => {
              void loadComments()
            }}
          >
            Retry · 重试
          </button>
        </div>
      )}

      <section>
        {loading ? (
          <div className='space-y-3'>
            {[0, 1, 2].map(item => (
              <div
                key={item}
                className='h-20 animate-pulse rounded-md bg-gray-100 dark:bg-gray-800'
              />
            ))}
          </div>
        ) : visibleRoots.length ? (
          <>
            <div>{visibleRoots.map(comment => renderComment(comment))}</div>
            {visibleRootCount < commentTree.length && (
              <button
                type='button'
                className='mt-4 w-full rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800'
                onClick={() =>
                  setVisibleRootCount(count => count + ROOT_PAGE_SIZE)
                }
              >
                Load more comments · 加载更多评论
              </button>
            )}
          </>
        ) : (
          <p className='rounded-md border border-dashed border-gray-300 py-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400'>
            No comments yet. Be the first to leave a note! · 还没有评论，来写第一条吧。
          </p>
        )}
      </section>
    </div>
  )
}

export default NotionComments
