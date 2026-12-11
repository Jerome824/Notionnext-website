import { hasEnabledComments } from '@/lib/utils/comments'
import CONFIG from '../config'
import { siteConfig } from '@/lib/config'

/**
 * 跳转到评论区
 * @returns {JSX.Element}
 * @constructor
 */
const JumpToCommentButton = ({ post }) => {
  if (post?.comment === 'Hide' || !hasEnabledComments(siteConfig) || !siteConfig('MATERY_WIDGET_TO_COMMENT', null, CONFIG)) {
    return <></>
  }

  function navToComment() {
    if (document.getElementById('comment')) {
      window.scrollTo({ top: document.getElementById('comment').offsetTop, behavior: 'smooth' })
    }
  }

  return (
    <div
      className='flex justify-center items-center text-center select-none'
      onClick={navToComment}>
      <i
        id='jumpToCommentButton'
        className='fas fa-comments transform hover:scale-105 active:scale-95 duration-200 text-white bg-brand-purple-700 hover:bg-brand-purple-800 active:bg-brand-purple-900 w-10 h-10 rounded-full dark:bg-brand-dark-surface dark:border dark:border-brand-dark-line dark:text-brand-dark-gold dark:hover:border-brand-dark-purple-border cursor-pointer flex justify-center items-center shadow-brand-md'
      />
    </div>
  )
}

export default JumpToCommentButton
