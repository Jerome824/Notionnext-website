import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * 带可点击/拖拽横向进度条的分页控件（与个人主站 about.html 交互风格统一）
 * @param page 当前页码
 * @param totalPage 总页数
 * @returns {JSX.Element}
 */
const PaginationSimple = ({ page, totalPage }) => {
  const router = useRouter()
  const currentPage = Math.max(1, Number(page) || 1)
  const safeTotal = Math.max(1, Number(totalPage) || 1)
  const showPrev = currentPage > 1
  const showNext = currentPage < safeTotal

  const pagePrefix = router.asPath
    .split('?')[0]
    .replace(/\/page\/[1-9]\d*/, '')
    .replace(/\/$/, '')

  const buildHref = useCallback(
    targetPage => {
      const clamped = Math.min(safeTotal, Math.max(1, targetPage))
      return {
        pathname:
          clamped <= 1 ? `${pagePrefix}/` : `${pagePrefix}/page/${clamped}`,
        query: router.query.s ? { s: router.query.s } : {}
      }
    },
    [pagePrefix, router.query.s, safeTotal]
  )

  const trackRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragRatio, setDragRatio] = useState(null)
  const [hoverInfo, setHoverInfo] = useState(null)

  // 页面路由变化后重置拖拽状态
  useEffect(() => {
    setIsDragging(false)
    setDragRatio(null)
  }, [currentPage, safeTotal])

  const ratioFromClientX = useCallback(clientX => {
    const el = trackRef.current
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return 0
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  }, [])

  const pageFromRatio = useCallback(
    ratio => {
      if (safeTotal <= 1) return 1
      return Math.min(
        safeTotal,
        Math.max(1, Math.round(ratio * (safeTotal - 1)) + 1)
      )
    },
    [safeTotal]
  )

  const navigateToPage = useCallback(
    targetPage => {
      if (targetPage === currentPage) return
      router.push(buildHref(targetPage))
    },
    [buildHref, currentPage, router]
  )

  const handlePointerDown = e => {
    if (safeTotal <= 1) return
    e.preventDefault()
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    const r = ratioFromClientX(e.clientX)
    setIsDragging(true)
    setDragRatio(r)
  }

  const handlePointerMove = e => {
    if (safeTotal <= 1) return
    const r = ratioFromClientX(e.clientX)
    if (isDragging) {
      setDragRatio(r)
    } else {
      setHoverInfo({ ratio: r, page: pageFromRatio(r) })
    }
  }

  const handlePointerUp = e => {
    if (!isDragging) return
    if (
      e.currentTarget.hasPointerCapture &&
      e.currentTarget.hasPointerCapture(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    const r = ratioFromClientX(e.clientX)
    const target = pageFromRatio(r)
    setIsDragging(false)
    setDragRatio(null)
    navigateToPage(target)
  }

  const handlePointerCancel = () => {
    setIsDragging(false)
    setDragRatio(null)
  }

  const handleKeyDown = e => {
    if (e.key === 'ArrowLeft' && showPrev) {
      e.preventDefault()
      navigateToPage(currentPage - 1)
    } else if (e.key === 'ArrowRight' && showNext) {
      e.preventDefault()
      navigateToPage(currentPage + 1)
    } else if (e.key === 'Home' && currentPage !== 1) {
      e.preventDefault()
      navigateToPage(1)
    } else if (e.key === 'End' && currentPage !== safeTotal) {
      e.preventDefault()
      navigateToPage(safeTotal)
    }
  }

  const baseRatio =
    safeTotal <= 1 ? 0 : (currentPage - 1) / (safeTotal - 1)
  const activeRatio = isDragging && dragRatio !== null ? dragRatio : baseRatio
  const activePage =
    isDragging && dragRatio !== null ? pageFromRatio(dragRatio) : currentPage

  const thumbWidthPct =
    safeTotal <= 1 ? 100 : Math.max(12, Math.min(42, 100 / safeTotal))
  const thumbLeftPct = activeRatio * (100 - thumbWidthPct)

  const formatNum = n => String(n).padStart(2, '0')

  const navBtnBase =
    'w-10 h-10 rounded-full inline-flex items-center justify-center border transition-all duration-200 shrink-0'
  const navBtnEnabled =
    'bg-brand-surface dark:bg-brand-dark-surface border-brand-line dark:border-brand-dark-line text-brand-ink dark:text-brand-dark-ink shadow-sm hover:bg-brand-purple-50 hover:border-brand-purple-700 hover:text-brand-purple-700 hover:shadow-brand-sm dark:hover:bg-[#231F2E] dark:hover:border-brand-dark-purple dark:hover:text-brand-dark-purple active:scale-95 cursor-pointer'
  const navBtnDisabled =
    'bg-brand-surface dark:bg-brand-dark-surface border-brand-line dark:border-brand-dark-line text-brand-ink-muted dark:text-brand-dark-ink-soft opacity-40 cursor-not-allowed pointer-events-none'

  return (
    <nav
      aria-label='Blog pagination'
      className='my-10 mx-4 sm:mx-6 flex items-center gap-4 sm:gap-5 select-none'
    >
      {/* 左侧圆角方向按钮（对齐个人主站 about.html） */}
      <div className='inline-flex items-center gap-2 shrink-0'>
        <SmartLink href={buildHref(currentPage - 1)} passHref legacyBehavior>
          <button
            type='button'
            rel='prev'
            aria-label='Previous page'
            disabled={!showPrev}
            className={`${navBtnBase} ${
              showPrev ? navBtnEnabled : navBtnDisabled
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
        </SmartLink>

        <SmartLink href={buildHref(currentPage + 1)} passHref legacyBehavior>
          <button
            type='button'
            rel='next'
            aria-label='Next page'
            disabled={!showNext}
            className={`${navBtnBase} ${
              showNext ? navBtnEnabled : navBtnDisabled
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
        </SmartLink>
      </div>

      {/* 中间可点击 & 可拖拽横向滚动条 */}
      <div
        ref={trackRef}
        role='slider'
        tabIndex={0}
        aria-label='Jump to page'
        aria-valuemin={1}
        aria-valuemax={safeTotal}
        aria-valuenow={activePage}
        aria-valuetext={`Page ${activePage} of ${safeTotal}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onMouseLeave={() => setHoverInfo(null)}
        onKeyDown={handleKeyDown}
        className='relative flex-1 h-7 flex items-center cursor-pointer group touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple-700/40 rounded-full'
      >
        {/* 悬浮 / 拖拽时即时提示目标页码 */}
        {(isDragging || hoverInfo) && safeTotal > 1 && (
          <span
            style={{
              left: `${(isDragging ? activeRatio : hoverInfo.ratio) * 100}%`
            }}
            className='pointer-events-none absolute -top-6 -translate-x-1/2 px-2 py-0.5 rounded-full text-[11px] font-mono tabular-nums font-semibold bg-brand-purple-700 text-white dark:bg-brand-dark-purple dark:text-brand-dark-canvas shadow-sm whitespace-nowrap transition-opacity duration-150'
          >
            P.{isDragging ? activePage : hoverInfo.page}
          </span>
        )}

        <div
          className={`w-full rounded-full relative overflow-hidden transition-all duration-150 bg-brand-line dark:bg-brand-dark-line ${
            isDragging
              ? 'h-[5px] bg-[#D8D0C1] dark:bg-[#3A3548]'
              : 'h-[3px] group-hover:h-[5px] group-hover:bg-[#D8D0C1] dark:group-hover:bg-[#3A3548]'
          }`}
        >
          <div
            style={{
              width: `${thumbWidthPct}%`,
              left: `${thumbLeftPct}%`
            }}
            className={`absolute top-0 h-full rounded-full bg-brand-purple-700 group-hover:bg-brand-purple-800 dark:bg-brand-dark-purple dark:group-hover:bg-brand-dark-gold ${
              isDragging
                ? 'transition-none'
                : 'transition-[left,background-color] duration-200 ease-out'
            }`}
          />
        </div>
      </div>

      {/* 右侧等宽页码显示 */}
      <span
        className='font-mono text-xs tabular-nums tracking-wider text-brand-ink-muted dark:text-brand-dark-ink-soft shrink-0 min-w-[3.4rem] text-right'
        title={`Page ${activePage} of ${safeTotal}`}
      >
        <span className='font-semibold text-brand-ink dark:text-brand-dark-ink'>
          {formatNum(activePage)}
        </span>
        <span className='mx-1 opacity-50'>/</span>
        <span>{formatNum(safeTotal)}</span>
      </span>
    </nav>
  )
}

export default PaginationSimple
