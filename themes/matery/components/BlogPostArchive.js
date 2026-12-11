import SmartLink from '@/components/SmartLink'

/**
 * 博客归档列表
 * @param posts 所有文章
 * @param archiveTitle 归档标题
 * @returns {JSX.Element}
 * @constructor
 */
const BlogPostArchive = ({ posts = [], archiveTitle }) => {
  if (!posts || posts.length === 0) {
    return <></>
  } else {
    return (
      <div>
        <div
          className='pt-16 pb-4 text-3xl text-brand-ink dark:text-brand-dark-ink'
          id={archiveTitle}>
          {archiveTitle}
        </div>
        <ul>
          {posts?.map(post => {
            return (
              <li
                key={post.id}
                className='border-l-2 border-brand-line p-1 text-xs md:text-base items-center hover:scale-x-105 hover:border-brand-purple dark:hover:border-brand-gold dark:border-brand-purple transform duration-500'>
                <div id={post?.publishDay}>
                  <span className='text-brand-ink-muted dark:text-brand-dark-ink-soft font-mono'>{post.date?.start_date}</span>{' '}
                  &nbsp;
                  <SmartLink
                    href={post?.href}
                    passHref
                    className='dark:text-brand-dark-ink dark:hover:text-brand-gold overflow-x-hidden hover:underline hover:text-brand-purple cursor-pointer text-brand-ink'>
                    {post.title}
                  </SmartLink>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }
}

export default BlogPostArchive
