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
  const purpleFill = isTransparent
    ? 'fill-[#C49BF2]'
    : 'fill-[#552583] dark:fill-[#C49BF2]'
  const purpleStroke = isTransparent
    ? 'stroke-[#C49BF2]'
    : 'stroke-[#552583] dark:stroke-[#C49BF2]'
  const goldFill = isTransparent
    ? 'fill-[#FDB927]'
    : 'fill-[#B87B00] dark:fill-[#FDB927]'
  const goldStroke = isTransparent
    ? 'stroke-[#FDB927]'
    : 'stroke-[#B87B00] dark:stroke-[#FDB927]'
  const meteorFill = isTransparent
    ? 'fill-[#D4B6FA]'
    : 'fill-[#9A72C4] dark:fill-[#D4B6FA]'

  return (
    <SmartLink href='/' passHref legacyBehavior>
      <a className='inline-flex items-center gap-2.5 cursor-pointer py-1 rounded hover:opacity-85 active:scale-[0.98] transition-all duration-200'>
        <svg
          className='w-8 h-8 shrink-0'
          viewBox='0 0 120 120'
          aria-hidden='true'
        >
          <path
            className={purpleFill}
            d='M 69.94,8.22 L 76.35,13.25 L 73.04,25.61 L 69.16,28.51 L 60.46,26.18 L 58.55,21.73 L 61.86,9.37 Z M 61.89,10.82 L 57.93,9.76 L 57.41,11.69 L 61.37,12.75 Z M 60.8,14.88 L 56.84,13.82 L 56.32,15.75 L 60.28,16.81 Z M 59.71,18.93 L 55.75,17.87 L 55.23,19.81 L 59.19,20.87 Z M 75.6,14.5 L 79.56,15.56 L 79.05,17.49 L 75.09,16.43 Z M 74.52,18.55 L 78.48,19.61 L 77.96,21.55 L 74,20.49 Z M 73.43,22.61 L 77.39,23.67 L 76.87,25.6 L 72.91,24.54 Z M 59.69,29.07 L 68.38,31.4 L 67.01,36.52 L 58.32,34.19 Z M 57.67,36.61 L 66.36,38.94 L 64.99,44.06 L 56.3,41.73 Z M 55.65,44.14 L 64.34,46.47 L 62.97,51.59 L 54.28,49.26 Z M 53.63,51.68 L 62.32,54.01 L 60.95,59.13 L 52.26,56.8 Z M 51.61,59.21 L 60.31,61.54 L 58.93,66.66 L 50.24,64.33 Z'
          />
          <g className={purpleFill}>
            <circle cx='56.89' cy='10.52' r='1.85' />
            <circle cx='55.81' cy='14.58' r='1.85' />
            <circle cx='54.72' cy='18.63' r='1.85' />
            <circle cx='80.08' cy='16.73' r='1.85' />
            <circle cx='78.99' cy='20.79' r='1.85' />
            <circle cx='77.9' cy='24.84' r='1.85' />
          </g>
          <path
            fill='none'
            className={purpleStroke}
            strokeWidth='6.4'
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M 54.02,67.62 L 49.62,84.04 C 46.2,98.2 37.8,107.2 26.8,107.2 C 14.2,107.2 7.4,97.8 7.4,84.6 C 7.4,75.8 13.4,70.2 20.4,70.2 C 24.4,70.2 26.8,72.6 27.8,76 C 28.8,72.6 31.2,70.2 35.2,70.2 C 41.2,70.2 46,74.8 46,81.4 C 46,86.2 43.2,90.4 38.6,93.6'
          />
          <path
            className={goldFill}
            d='M 27.4,96.8 C 21.8,93 18.2,89.4 18.2,85.4 C 18.2,82.6 20.4,80.6 23,80.6 C 25,80.6 26.5,81.8 27.4,83.6 C 28.3,81.8 29.8,80.6 31.8,80.6 C 34.4,80.6 36.6,82.6 36.6,85.4 C 36.6,89.4 33,93 27.4,96.8 Z'
          />
          <path
            fill='none'
            className={purpleStroke}
            strokeWidth='6'
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M 54.8,78.5 C 58.8,81.4 63.4,81.8 68,78.4 C 71.2,76 73.4,76.4 75.6,79.2 C 81.4,86.2 90.2,88.6 101.6,90 C 107.8,90.8 110.8,94.6 109.8,99.8 C 108.8,104.2 104.4,106.6 97,106.6 L 47,106.6'
          />
          <path
            fill='none'
            className={goldStroke}
            strokeWidth='3.2'
            strokeLinecap='round'
            d='M 57.5,99.8 L 101.2,99.8 C 104,99.8 105.8,98.8 106.8,97.4'
          />
          <path
            fill='none'
            className={purpleStroke}
            strokeWidth='2.4'
            strokeLinecap='round'
            d='M 72,85 L 77.5,94.5 M 78.5,87.2 L 83.2,94.5 M 53.2,94 C 59.4,93.8 63.8,90.5 65.2,85'
          />
          <path
            className={meteorFill}
            opacity='0.58'
            d='M 94.75,11.75 L 85.29,22.79 L 83.71,21.21 Z M 112.96,42.54 L 102.79,54.29 L 101.21,52.71 Z M 87.99,36.51 L 80.24,45.74 L 78.76,44.26 Z'
          />
          <g className={goldFill} opacity='0.82'>
            <circle cx='84.5' cy='22' r='1.55' />
            <circle cx='102' cy='53.5' r='1.55' />
            <circle cx='79.5' cy='45' r='1.45' />
          </g>
          <path
            className={goldFill}
            d='M 95.5,11 Q 97.9,25.3 100.1,26.9 Q 101.7,29.25 113,31.5 Q 101.7,33.75 100.1,36.1 Q 97.9,37.7 95.5,52 Q 93.1,37.7 90.9,36.1 Q 89.3,33.75 78,31.5 Q 89.3,29.25 90.9,26.9 Q 93.1,25.3 95.5,11 Z M 95.5,31.5 L 99.63,33.51 L 103,39 L 97.51,35.63 Z M 95.5,31.5 L 93.49,35.63 L 88,39 L 91.37,33.51 Z M 95.5,31.5 L 91.37,29.49 L 88,24 L 93.49,27.37 Z M 95.5,31.5 L 97.51,27.37 L 103,24 L 99.63,29.49 Z'
          />
          <circle cx='95.5' cy='31.5' r='5.4' className={goldFill} />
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
