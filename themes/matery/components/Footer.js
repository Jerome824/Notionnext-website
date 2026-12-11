import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import { siteConfig } from '@/lib/config'

const Footer = ({ title }) => {
  const d = new Date()
  const currentYear = d.getFullYear()
  const copyrightDate = (function () {
    if (
      Number.isInteger(siteConfig('SINCE')) &&
      siteConfig('SINCE') < currentYear
    ) {
      return siteConfig('SINCE') + '-' + currentYear
    }
    return currentYear
  })()

  return (
    <footer className='relative z-10 flex-shrink-0 bg-brand-footer text-brand-ink-soft border-t border-brand-line dark:bg-brand-dark-canvas dark:text-brand-dark-ink-soft dark:border-brand-dark-line justify-center text-center m-auto w-full leading-6 text-sm p-7'>
      {/* <DarkModeButton/> */}
      <i className='fas fa-copyright' /> {`${copyrightDate}`}{' '}
      <span>
        <span className='w-5 mx-1 text-center text-brand-ink-muted dark:text-brand-dark-ink-soft'>
          <i className='animate-pulse fas fa-heart' />
        </span>{' '}
        <a
          href={siteConfig('LINK')}
          className='underline font-bold text-brand-ink hover:text-brand-purple-700 dark:text-brand-dark-ink dark:hover:text-brand-dark-gold'>
          {siteConfig('AUTHOR')}
        </a>
        .<br />
        {siteConfig('BEI_AN') && (
          <>
            <i className='fas fa-shield-alt' />{' '}
            <a href={siteConfig('BEI_AN_LINK')} className='mr-2'>
              {siteConfig('BEI_AN')}
            </a>
            <br />
          </>
        )}
        <BeiAnGongAn />
        <span className='hidden busuanzi_container_site_pv'>
          <i className='fas fa-eye' />
          <span className='px-1 busuanzi_value_site_pv'> </span>{' '}
        </span>
        <span className='pl-2 hidden busuanzi_container_site_uv'>
          <i className='fas fa-users' />{' '}
          <span className='px-1 busuanzi_value_site_uv'> </span>{' '}
        </span>
        <br />
        <h1 className='editorial-display text-base font-medium text-brand-ink dark:text-brand-dark-ink mt-1'>{title}</h1>
        <span className='text-xs text-brand-ink-muted dark:text-brand-dark-ink-soft'>
          Powered by{' '}
          <a
            href='https://github.com/notionnext-org/NotionNext'
            className='underline hover:text-brand-purple-700 dark:text-brand-dark-ink dark:hover:text-brand-dark-gold'>
            NotionNext {siteConfig('VERSION')}
          </a>
          {' · '}
          <a
            href='https://jeromelau.vercel.app/'
            target='_blank'
            rel='noopener noreferrer'
            className='underline hover:text-brand-purple-700 dark:text-brand-dark-ink dark:hover:text-brand-dark-gold'>
            Portfolio ↗
          </a>
          .
        </span>
      </span>
      <br />
    </footer>
  )
}

export default Footer
