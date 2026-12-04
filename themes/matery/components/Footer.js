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
    <footer className='relative z-10 flex-shrink-0 bg-[#F5F2EB] text-[#635F56] border-t border-[#E6E1D5] dark:bg-[#0e0d12] dark:text-gray-300 dark:border-gray-800 justify-center text-center m-auto w-full leading-6 text-sm p-7'>
      {/* <DarkModeButton/> */}
      <i className='fas fa-copyright' /> {`${copyrightDate}`}{' '}
      <span>
        <span className='w-5 mx-1 text-center text-[#461D6E] dark:text-[#FDB927]'>
          <i className='animate-pulse fas fa-heart' />
        </span>{' '}
        <a
          href={siteConfig('LINK')}
          className='underline font-bold text-[#1B1917] hover:text-[#461D6E] dark:text-gray-200 dark:hover:text-[#FDB927]'>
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
        <h1 className='editorial-display text-base font-medium text-[#1B1917] dark:text-gray-100 mt-1'>{title}</h1>
        <span className='text-xs text-[#989284]'>
          Powered by{' '}
          <a
            href='https://github.com/notionnext-org/NotionNext'
            className='underline hover:text-[#461D6E] dark:text-gray-300'>
            NotionNext {siteConfig('VERSION')}
          </a>
          {' · '}
          <a
            href='https://jeromelau.vercel.app/'
            target='_blank'
            rel='noopener noreferrer'
            className='underline hover:text-[#461D6E] dark:text-gray-300'>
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
