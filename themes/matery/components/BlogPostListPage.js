import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useCallback, useEffect, useRef, useState } from 'react'
import BlogPostCard from './BlogPostCard'
import BlogPostListEmpty from './BlogPostListEmpty'
import PaginationSimple from './PaginationSimple'

/**
 * 无刷新平滑横向滚动文章画廊（与个人主站 about.html 第 4 节完全一致的交互）
 * 桌面端 2 行横向排列（一屏 6 篇 + 底部控件同框），移动端单行横滑
 */
const HorizontalPostShelf = ({ posts = [], siteInfo }) => {
  const trackRef = useRef(null)
  const railRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [thumbStyle, setThumbStyle] = useState({ width: 16, left: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)

  const syncScrollUI = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    const sl = track.scrollLeft
    setCanPrev(sl > 6)
    setCanNext(maxScroll > 6 && sl < maxScroll - 6)

    if (maxScroll <= 0) {
      setThumbStyle({ width: 100, left: 0 })
      setScrollPct(0)
      return
    }
    const visibleRatio = track.clientWidth / track.scrollWidth
    const thumbW = Math.max(12, Math.min(40, visibleRatio * 100))
    const progress = Math.min(1, Math.max(0, sl / maxScroll))
    const thumbL = progress * (100 - thumbW)
    setThumbStyle({ width: thumbW, left: thumbL })
    setScrollPct(progress)
  }, [])

  useEffect(() => {
    syncScrollUI()
    const raf = requestAnimationFrame(syncScrollUI)
    window.addEventListener('resize', syncScrollUI)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', syncScrollUI)
    }
  }, [syncScrollUI, posts.length])

  const scrollByStep = direction => {
    const track = trackRef.current
    if (!track) return
    const step = Math.max(320, track.clientWidth * 0.88)
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const scrollToClientX = useCallback((clientX, smooth = false) => {
    const track = trackRef.current
    const rail = railRef.current
    if (!track || !rail) return
    const rect = rail.getBoundingClientRect()
    if (rect.width <= 0) return
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    if (maxScroll <= 0) return

    const visibleRatio = track.clientWidth / track.scrollWidth
    const thumbW = Math.max(12, Math.min(40, visibleRatio * 100)) / 100
    const usable = Math.max(0.01, 1 - thumbW)
    const rawRatio = (clientX - rect.left) / rect.width
    // 让滑块中心对准鼠标位置，拖到两端自然贴边
    const normalized = Math.min(1, Math.max(0, (rawRatio - thumbW / 2) / usable))
    const targetLeft = normalized * maxScroll

    if (smooth) {
      track.scrollTo({ left: targetLeft, behavior: 'smooth' })
    } else {
      track.scrollLeft = targetLeft
    }
  }, [])

  const handleRailPointerDown = e => {
    e.preventDefault()
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    setIsDragging(true)
    scrollToClientX(e.clientX, false)
  }

  const handleRailPointerMove = e => {
    if (!isDragging) return
    scrollToClientX(e.clientX, false)
  }

  const handleRailPointerUp = e => {
    if (!isDragging) return
    if (
      e.currentTarget.hasPointerCapture &&
      e.currentTarget.hasPointerCapture(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setIsDragging(false)
  }

  const handleKeyDown = e => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollByStep(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollByStep(1)
    }
  }

  // 计算当前可视文章区间提示（仅展示用，不影响平滑滚动）
  const total = posts.length
  const visibleCount = Math.min(total, 6)
  const startIdx = Math.min(
    Math.max(1, Math.round(scrollPct * Math.max(0, total - visibleCount)) + 1),
    total
  )
  const endIdx = Math.min(total, startIdx + visibleCount - 1)
  const pad2 = n => String(n).padStart(2, '0')

  const navBtnBase =
    'w-10 h-10 rounded-full inline-flex items-center justify-center border transition-all duration-200 shrink-0'
  const navBtnEnabled =
    'bg-brand-surface dark:bg-brand-dark-surface border-brand-line dark:border-brand-dark-line text-brand-ink dark:text-brand-dark-ink shadow-sm hover:bg-brand-purple-50 hover:border-brand-purple-700 hover:text-brand-purple-700 hover:shadow-brand-sm dark:hover:bg-[#231F2E] dark:hover:border-brand-dark-purple dark:hover:text-brand-dark-purple active:scale-95 cursor-pointer'
  const navBtnDisabled =
    'bg-brand-surface dark:bg-brand-dark-surface border-brand-line dark:border-brand-dark-line text-brand-ink-muted dark:text-brand-dark-ink-soft opacity-40 cursor-not-allowed'

  return (
    <div className='w-full pt-4 pb-8 px-2 sm:px-4'>
      {/* 真正无刷新平滑横向滚动轨道：桌面 2 行 × 多列，移动 1 行 */}
      <div
        id='blog-horizontal-track'
        ref={trackRef}
        onScroll={syncScrollUI}
        className='matery-h-track grid grid-flow-col grid-rows-1 md:grid-rows-2 auto-cols-[85%] sm:auto-cols-[47%] lg:auto-cols-[31.8%] gap-5 overflow-x-auto pt-2 pb-5 px-1'
      >
        {posts.map((post, index) => (
          <div key={post.id} className='h-full'>
            <BlogPostCard
              index={index}
              post={post}
              siteInfo={siteInfo}
              disableAos
              compact
            />
          </div>
        ))}
      </div>

      {/* 底部方向按钮 + 60fps 实时同步可拖拽横向滚动条（复刻个人主站 about.html） */}
      <div
        aria-label='Blog horizontal scroll controls'
        className='mt-3 px-1 flex items-center gap-4 sm:gap-5 select-none'
      >
        <div className='inline-flex items-center gap-2 shrink-0'>
          <button
            type='button'
            aria-label='Scroll posts left'
            disabled={!canPrev}
            onClick={() => scrollByStep(-1)}
            className={`${navBtnBase} ${
              canPrev ? navBtnEnabled : navBtnDisabled
            }`}
          >
            <svg
              width='16'
              height='16'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <polyline points='15 18 9 12 15 6' />
            </svg>
          </button>

          <button
            type='button'
            aria-label='Scroll posts right'
            disabled={!canNext}
            onClick={() => scrollByStep(1)}
            className={`${navBtnBase} ${
              canNext ? navBtnEnabled : navBtnDisabled
            }`}
          >
            <svg
              width='16'
              height='16'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <polyline points='9 18 15 12 9 6' />
            </svg>
          </button>
        </div>

        {/* 可直接按住丝滑拖动的横向进度条 */}
        <div
          ref={railRef}
          role='scrollbar'
          aria-controls='blog-horizontal-track'
          aria-orientation='horizontal'
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(scrollPct * 100)}
          tabIndex={0}
          onPointerDown={handleRailPointerDown}
          onPointerMove={handleRailPointerMove}
          onPointerUp={handleRailPointerUp}
          onPointerCancel={handleRailPointerUp}
          onKeyDown={handleKeyDown}
          className='flex-1 h-7 flex items-center cursor-pointer group touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple-700/40 rounded-full'
        >
          <div
            className={`w-full rounded-full relative overflow-hidden transition-all duration-150 bg-brand-line dark:bg-brand-dark-line ${
              isDragging
                ? 'h-[6px] bg-[#D8D0C1] dark:bg-[#3A3548]'
                : 'h-[3px] group-hover:h-[6px] group-hover:bg-[#D8D0C1] dark:group-hover:bg-[#3A3548]'
            }`}
          >
            <div
              style={{
                width: `${thumbStyle.width}%`,
                left: `${thumbStyle.left}%`
              }}
              className='absolute top-0 h-full rounded-full bg-brand-purple-700 group-hover:bg-brand-purple-800 dark:bg-brand-dark-purple dark:group-hover:bg-brand-dark-gold'
            />
          </div>
        </div>

        {/* 右侧实时文章区间进度 */}
        <span className='font-mono text-xs tabular-nums tracking-wider text-brand-ink-muted dark:text-brand-dark-ink-soft shrink-0 min-w-[4.8rem] text-right'>
          <span className='font-semibold text-brand-ink dark:text-brand-dark-ink'>
            {pad2(startIdx)}–{pad2(endIdx)}
          </span>
          <span className='mx-1 opacity-50'>/</span>
          <span>{pad2(total)}</span>
        </span>
      </div>
    </div>
  )
}

/**
 * 文章列表分页表格
 * 首页有 allHomePosts 时启用无刷新横向平滑滚动画廊；分类/标签/分页子路由保持网格分页
 */
const BlogPostListPage = ({
  page = 1,
  posts = [],
  allHomePosts,
  postCount,
  siteInfo
}) => {
  const { NOTION_CONFIG } = useGlobal()
  const POSTS_PER_PAGE = siteConfig('POSTS_PER_PAGE', null, NOTION_CONFIG)
  const totalPage = Math.ceil(postCount / POSTS_PER_PAGE)
  const showPagination = postCount >= POSTS_PER_PAGE

  // 首页：全部已发布文章平滑横向滑动，零页面重载
  if (Array.isArray(allHomePosts) && allHomePosts.length > 0 && Number(page) === 1) {
    return <HorizontalPostShelf posts={allHomePosts} siteInfo={siteInfo} />
  }

  if (!posts || posts.length === 0 || page > totalPage) {
    return <BlogPostListEmpty />
  } else {
    return (
      <div className='w-full'>
        <div className='pt-6'></div>
        {/* 文章列表 */}
        <div className='pt-4 flex flex-wrap pb-12'>
          {posts?.map((post, index) => (
            <div key={post.id} className='xl:w-1/3 md:w-1/2 w-full p-4'>
              {' '}
              <BlogPostCard index={index} post={post} siteInfo={siteInfo} />
            </div>
          ))}
        </div>
        {showPagination && (
          <PaginationSimple page={page} totalPage={totalPage} />
        )}
      </div>
    )
  }
}

export default BlogPostListPage
