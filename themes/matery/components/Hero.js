// import Image from 'next/image'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { loadExternalResource } from '@/lib/utils'
import { useEffect } from 'react'
import CONFIG from '../config'

let wrapperTop = 0

/**
 * 首页英雄区
 * 是一张大图，带个居中按钮
 * @returns 头图
 */
const Hero = props => {
  const { siteInfo } = props
  const { locale } = useGlobal()
  const GREETING_WORDS = siteConfig('GREETING_WORDS')
  const GREETING_WORDS_TYPE_SPEED =
    Number(siteConfig('GREETING_WORDS_TYPE_SPEED')) || 200
  const GREETING_WORDS_BACK_SPEED =
    Number(siteConfig('GREETING_WORDS_BACK_SPEED')) || 100
  useEffect(() => {
    let disposed = false
    let typedInstance
    updateHeaderHeight()
    if (document.getElementById('typed')) {
      const greetingList = (GREETING_WORDS || '')
        .split(String(GREETING_WORDS || '').includes('|') ? '|' : ',')
        .map(s => s.trim())
        .filter(Boolean)
      loadExternalResource('/js/typed.min.js', 'js')
        .then(() => {
          if (!disposed && window.Typed && greetingList.length > 0) {
            typedInstance = new window.Typed('#typed', {
              strings: greetingList,
              typeSpeed: GREETING_WORDS_TYPE_SPEED,
              backSpeed: GREETING_WORDS_BACK_SPEED,
              backDelay: 600,
              showCursor: true,
              smartBackspace: true
            })
          }
        })
        .catch(() => {})
    }

    window.addEventListener('resize', updateHeaderHeight)
    return () => {
      disposed = true
      typedInstance?.destroy()
      window.removeEventListener('resize', updateHeaderHeight)
    }
  }, [GREETING_WORDS, GREETING_WORDS_TYPE_SPEED, GREETING_WORDS_BACK_SPEED])

  function updateHeaderHeight() {
    requestAnimationFrame(() => {
      const wrapperElement = document.getElementById('wrapper')
      wrapperTop = wrapperElement?.offsetTop
    })
  }

  return (
    <header
      id='header'
      style={{ zIndex: 1 }}
      className='w-full h-screen relative bg-brand-dark-surface overflow-hidden'
    >
      <div className='text-white absolute inset-0 flex flex-col items-center justify-center w-full px-6 text-center z-20'>
        {/* 站点标题 */}
        <div className='editorial-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight shadow-text'>
          {siteInfo?.title || siteConfig('TITLE')}
        </div>
        {/* 站点欢迎语 */}
        <div className='mt-3 min-h-[3rem] flex items-center justify-center text-center shadow-text text-white/95 text-base sm:text-lg max-w-2xl'>
          <span id='typed' />
        </div>
        {/* 滚动按钮 */}
        <button
          type='button'
          onClick={() => {
            window.scrollTo({ top: wrapperTop, behavior: 'smooth' })
          }}
          className='mt-10 inline-flex items-center justify-center gap-2.5 px-7 py-3 min-w-[11rem] rounded-full border border-white/40 bg-brand-purple-700/85 backdrop-blur-md text-sm font-semibold tracking-wide text-white shadow-brand-lg cursor-pointer transition-all duration-200 hover:bg-brand-purple-800 hover:border-brand-gold hover:text-brand-gold active:bg-brand-purple-900 active:scale-[0.98] z-40'
        >
          <i className='animate-bounce fas fa-angle-double-down text-xs' />
          <span>
            {siteConfig('MATERY_SHOW_START_READING', null, CONFIG) &&
              locale.COMMON.START_READING}
          </span>
        </button>
      </div>

      <LazyImage
        priority={true}
        id='header-cover'
        src={siteInfo?.pageCover}
        className={`header-cover object-center w-full h-screen object-cover ${siteConfig('MATERY_HOME_NAV_BACKGROUND_IMG_FIXED', null, CONFIG) ? 'fixed' : ''}`}
      />
    </header>
  )
}

export default Hero
