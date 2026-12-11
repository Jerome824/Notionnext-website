import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
/**
 * 站点logo
 * 这里默认只支持纯文字
 * @param {*} props
 * @returns
 */
const Logo = props => {
  const { siteInfo, isTransparent = false } = props
  const title = siteInfo?.title || siteConfig('TITLE') || 'JeromeBlog'
  const isDefaultBrand = /^jerome\s*blog$/i.test(String(title).trim())
  return (
    <SmartLink href='/' passHref legacyBehavior>
      <a className='inline-flex items-center gap-2.5 cursor-pointer py-1 rounded hover:opacity-85 active:scale-[0.98] transition-all duration-200'>
        <svg
          className='w-7 h-7 shrink-0'
          viewBox='0 0 256 256'
          aria-hidden='true'
        >
          <path
            className={
              isTransparent
                ? 'fill-[#C49BF2]'
                : 'fill-brand-purple-700 dark:fill-brand-dark-purple'
            }
            d='M 151.5 44 L 181.4 74 L 151.4 186 H 231.1 L 222 220 H 92 A 66 66 0 0 1 26 154 H 62 A 30 30 0 0 0 122 154 Z'
          />
          <polygon
            className={
              isTransparent
                ? 'fill-[#C49BF2]'
                : 'fill-brand-purple-700 dark:fill-brand-dark-purple'
            }
            points='206,26 228,48 206,70 184,48'
          />
          <circle
            cx='92'
            cy='130'
            r='17'
            className={
              isTransparent
                ? 'fill-[#FDB927]'
                : 'fill-brand-gold dark:fill-brand-dark-gold'
            }
          />
        </svg>
        {isDefaultBrand ? (
          <span className='inline-flex items-baseline gap-1.5 leading-none'>
            <span
              style={{ fontFamily: '"Permanent Marker", cursive' }}
              className={`text-[1.35rem] tracking-[0.01em] font-normal ${
                isTransparent
                  ? 'text-white'
                  : 'text-brand-ink dark:text-brand-dark-ink'
              }`}
            >
              Jerome
            </span>
            <span
              style={{ fontFamily: '"Oswald", sans-serif' }}
              className={`text-[0.82rem] font-bold tracking-[0.18em] uppercase ${
                isTransparent
                  ? 'text-brand-gold'
                  : 'text-brand-purple-700 dark:text-brand-dark-gold'
              }`}
            >
              BLOG
            </span>
          </span>
        ) : (
          <span
            style={{ fontFamily: '"Permanent Marker", cursive' }}
            className='text-xl tracking-wide font-normal'
          >
            {title}
          </span>
        )}
      </a>
    </SmartLink>
  )
}
export default Logo
