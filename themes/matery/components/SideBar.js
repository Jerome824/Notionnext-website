import LazyImage from '@/components/LazyImage'
import { MenuListSide } from './MenuListSide'
import LangSwitcher from './LangSwitcher'
import { siteConfig } from '@/lib/config'

/**
 * 侧边抽屉
 * @param tags
 * @param currentTag
 * @returns {JSX.Element}
 * @constructor
 */
const SideBar = (props) => {
  const { siteInfo } = props

  return (
      <div id='side-bar' className='bg-brand-canvas dark:bg-brand-dark-canvas min-h-full'>
          <div className="mh-48 w-full bg-brand-purple-700 border-b-2 border-brand-gold dark:border-brand-dark-gold">
              <div className='mx-5 pt-6 pb-4'>
                  <LazyImage src={siteInfo?.icon} className='cursor-pointer rounded-full border-2 border-brand-gold/70 dark:border-brand-dark-gold/70' width={80} height={80} alt={siteConfig('AUTHOR')} />
                  <div className='editorial-display text-white text-xl my-1.5 font-medium'>{siteConfig('TITLE')}</div>
                  <div className='text-xs my-1 text-white/80 leading-relaxed'>{siteConfig('DESCRIPTION')}</div>
              </div>
          </div>
          <LangSwitcher variant='sidebar' />
          <MenuListSide {...props} />
      </div>
  )
}

export default SideBar
