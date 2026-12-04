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
          className='pt-16 pb-4 text-3xl dark:text-gray-300'
          id={archiveTitle}>
          {archiveTitle}
        </div>
        <ul>
          {posts?.map(post => {
            return (
              <li
                key={post.id}
                className='border-l-2 border-[#E6E1D5] p-1 text-xs md:text-base items-center hover:scale-x-105 hover:border-[#461D6E] dark:hover:border-[#FDB927] dark:border-[#461D6E] transform duration-500'>
                <div id={post?.publishDay}>
                  <span className='text-[#989284] font-mono'>{post.date?.start_date}</span>{' '}
                  &nbsp;
                  <SmartLink
                    href={post?.href}
                    passHref
                    className='dark:text-gray-300 dark:hover:text-[#FDB927] overflow-x-hidden hover:underline hover:text-[#461D6E] cursor-pointer text-[#1B1917]'>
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
