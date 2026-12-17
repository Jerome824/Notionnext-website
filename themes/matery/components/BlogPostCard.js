import LazyImage from '@/components/LazyImage'
import NotionIcon from '@/components/NotionIcon'
import TwikooCommentCount from '@/components/TwikooCommentCount'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { formatDateFmt } from '@/lib/utils/formatDate'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'
import { translateLabel } from '../utils/bilingual'
import TagItemMini from './TagItemMini'

/**
 * 博客列表：文章卡牌
 * @param {*} param0
 * @returns
 */
const BlogPostCard = ({
  index,
  post,
  showSummary,
  siteInfo,
  disableAos = false,
  compact = false
}) => {
  const { lang } = useGlobal()
  const showPreview =
    siteConfig('MATERY_POST_LIST_PREVIEW', null, CONFIG) && post.blockMap
  // matery 主题默认强制显示图片
  if (post && !post.pageCoverThumbnail) {
    post.pageCoverThumbnail = siteInfo?.pageCover
  }
  const showPageCover =
    siteConfig('MATERY_POST_LIST_COVER', null, CONFIG) &&
    post?.pageCoverThumbnail
  const delay = (index % 3) * 150
  const aosProps = disableAos
    ? {}
    : {
        'data-aos': 'zoom-in',
        'data-aos-duration': '500',
        'data-aos-delay': delay,
        'data-aos-once': 'true',
        'data-aos-anchor-placement': 'top-bottom'
      }

  return (
    <div
      {...aosProps}
      className={`w-full h-full ${compact ? '' : 'mb-4'} overflow-hidden rounded-lg border border-brand-line bg-brand-surface shadow-brand-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple-700 hover:shadow-brand-md active:scale-[0.99] dark:border-brand-dark-line dark:bg-brand-dark-surface dark:hover:border-brand-dark-purple-border`}>
      {/* 卡片主体 */}
      <header className='group flex flex-col h-full justify-between'>
        {/* 头部图片 填充卡片 */}
        {showPageCover ? (
          <SmartLink
            href={post?.href}
            prefetch={false}
            className={`flex w-full ${compact ? 'h-44' : 'h-52'} relative duration-200 rounded-t-lg cursor-pointer transform overflow-hidden`}>
            <LazyImage
              src={post?.pageCoverThumbnail}
              alt={post.title}
              className='h-full w-full group-hover:scale-110 group-hover:brightness-75 rounded-t-lg transform object-cover duration-500'
            />
            <h2 className='editorial-display absolute bottom-0 left-0 text-white p-5 text-xl sm:text-2xl font-medium leading-snug replace break-words w-full shadow-text z-30'>
              {siteConfig('POST_TITLE_ICON') && (
                <NotionIcon icon={post.pageIcon} />
              )}
              {post.title}
            </h2>
            {/* 放在图片的阴影遮罩，便于突出文字 */}
            <div className='h-2/3 w-full absolute left-0 bottom-0 z-20 transition-all duration-200 pointer-events-none'>
              <div className='h-full w-full absolute bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>
            </div>
          </SmartLink>
        ) : (
          <SmartLink
            href={post?.href}
            prefetch={false}
            className='block px-5 pt-5 text-xl font-medium leading-snug text-brand-ink hover:text-brand-purple-700 dark:text-brand-dark-ink dark:hover:text-brand-dark-gold transition-colors cursor-pointer'>
            <h2 className='editorial-display replace break-words'>
              {siteConfig('POST_TITLE_ICON') && (
                <NotionIcon icon={post.pageIcon} />
              )}
              {post.title}
            </h2>
          </SmartLink>
        )}

        {/* 文字描述 */}
        <main className='flex flex-col flex-1 justify-between'>
          {/* 描述：整个摘要区可直接点击阅读 */}
          <div className='px-5 pt-3 pb-2 flex flex-col flex-1 justify-between w-full text-brand-ink-soft dark:text-brand-dark-ink'>
            {(!showPreview || showSummary) && post.summary && (
              <SmartLink
                href={post?.href}
                prefetch={false}
                className='block flex-1 cursor-pointer group/summary focus:outline-none'>
                <p className='replace my-1.5 text-base leading-relaxed line-clamp-3 transition-colors group-hover/summary:text-brand-ink dark:group-hover/summary:text-brand-dark-ink'>
                  {post.summary}
                </p>
              </SmartLink>
            )}

            <div className='text-brand-ink-muted font-mono tabular-nums justify-between items-center flex my-2 pt-2 border-t border-brand-line/70 dark:border-brand-dark-line dark:text-brand-dark-ink-soft text-xs'>
              <div className='flex items-center'>
                <SmartLink
                  href={`/archive#${formatDateFmt(post?.publishDate, 'yyyy-MM')}`}
                  passHref
                  className='hover:text-brand-purple-700 dark:hover:text-brand-dark-gold hover:underline cursor-pointer leading-4 mr-3'>
                  <i className='far fa-clock mr-1' />
                  {post.date?.start_date || post.lastEditedDay}
                </SmartLink>
                <TwikooCommentCount
                  post={post}
                  className='hover:underline cursor-pointer text-xs'
                />
              </div>
              {post.category && (
                <SmartLink
                  href={`/category/${post.category}`}
                  passHref
                  className='cursor-pointer font-medium text-brand-purple-700 dark:text-brand-dark-purple hover:underline active:scale-[0.98] transform'>
                  <i className='mr-1 far fa-folder' />
                  {translateLabel(post.category, lang)}
                </SmartLink>
              )}
            </div>
          </div>

          {post?.tagItems && post?.tagItems.length > 0 && (
            <>
              <hr className='border-brand-line/70 dark:border-brand-dark-line' />
              <div className='text-gray-400 justify-between flex px-5 py-3'>
                <div className='md:flex-nowrap flex-wrap md:justify-start inline-block'>
                  <div className='flex flex-wrap gap-y-1.5'>
                    {post.tagItems.map(tag => (
                      <TagItemMini key={tag.name} tag={tag} />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </header>
    </div>
  )
}

export default BlogPostCard
