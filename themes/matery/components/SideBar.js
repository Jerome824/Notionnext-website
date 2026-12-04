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
      <div id='side-bar' className='bg-[#FAF7F2] dark:bg-[#121016] min-h-full'>
          <div className="mh-48 w-full bg-[#461D6E] border-b-2 border-[#FDB927]">
              <div className='mx-5 pt-6 pb-4'>
                  <LazyImage src={siteInfo?.icon} className='cursor-pointer rounded-full border-2 border-[#FDB927]/70' width={80} height={80} alt={siteConfig('AUTHOR')} />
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
