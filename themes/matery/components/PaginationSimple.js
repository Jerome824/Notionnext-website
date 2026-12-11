import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'

/**
 * 简易翻页插件
 * @param page 当前页码
 * @param showNext 是否有下一页
 * @returns {JSX.Element}
 * @constructor
 */
const PaginationSimple = ({ page, totalPage }) => {
  const router = useRouter()
  const currentPage = +page
  const showNext = currentPage < totalPage
  const pagePrefix = router.asPath.split('?')[0].replace(/\/page\/[1-9]\d*/, '').replace(/\/$/, '')
  return (
    <div className="my-10 mx-6 flex justify-between font-medium text-brand-ink dark:text-brand-dark-ink space-x-2">
      <SmartLink
        href={{
          pathname:
            currentPage - 1 === 1
              ? `${pagePrefix}/`
              : `${pagePrefix}/page/${currentPage - 1}`,
          query: router.query.s ? { s: router.query.s } : {}
        }}
        passHref
        legacyBehavior>
        <button
          rel="prev"
          className={`${
            currentPage === 1 ? 'opacity-30 bg-brand-surface-alt text-brand-ink-muted pointer-events-none ' : 'block text-white bg-brand-purple-700 hover:bg-brand-purple-800 active:bg-brand-purple-900 active:scale-[0.98]'
          } duration-200 px-3.5 py-2 shadow-brand-sm rounded-full`} >
          <i className='fas fa-angle-left text-2xl'/>
        </button>
      </SmartLink>
      <SmartLink
        href={{
          pathname: `${pagePrefix}/page/${currentPage + 1}`,
          query: router.query.s ? { s: router.query.s } : {}
        }}
        passHref
        legacyBehavior>
        <button
          rel="next"
          className={`${
            +showNext ? 'text-white bg-brand-purple-700 hover:bg-brand-purple-800 active:bg-brand-purple-900 active:scale-[0.98] ' : ' opacity-30 bg-brand-surface-alt text-brand-ink-muted pointer-events-none '
          } duration-200 px-4 py-2 shadow-brand-sm rounded-full`}
        >
          <i className='fas fa-angle-right text-2xl'/>
        </button>
      </SmartLink>
    </div>
  )
}

export default PaginationSimple
