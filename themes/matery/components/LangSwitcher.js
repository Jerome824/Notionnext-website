import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'

const LANG_STORAGE_KEY = 'notionnext_lang'

/**
 * Lightweight EN / 中文 toggle aligned with jeromesan-website's nav-lang-btn.
 */
export default function LangSwitcher({ variant = 'header', isTransparent = false }) {
  const { lang, changeLang } = useGlobal()
  const router = useRouter()
  const isZh = String(lang || '').toLowerCase().startsWith('zh')
  const nextLang = isZh ? 'en-US' : 'zh-CN'

  const handleToggle = () => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang)
    } catch (_) {}
    changeLang(nextLang)
    if (router?.isReady) {
      router.replace(
        {
          pathname: router.pathname,
          query: { ...router.query, lang: nextLang }
        },
        undefined,
        { shallow: true }
      )
    }
  }

  if (variant === 'sidebar') {
    return (
      <button
        type='button'
        onClick={handleToggle}
        aria-label={isZh ? 'Switch to English' : '切换至中文'}
        className='w-full flex items-center justify-between px-5 py-3 text-sm font-medium border-b border-brand-line dark:border-brand-dark-line text-brand-ink dark:text-brand-dark-ink hover:bg-brand-purple-50 dark:hover:bg-white/5 active:scale-[0.99] transition-all'>
        <span className='flex items-center gap-2'>
          <i className='fas fa-globe text-brand-purple-700 dark:text-brand-dark-purple' />
          <span>{isZh ? '语言 / Language' : 'Language / 语言'}</span>
        </span>
        <span className='px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border border-brand-purple-200 bg-brand-purple-50 text-brand-purple-700 dark:border-brand-dark-purple-border dark:bg-brand-purple-900/50 dark:text-brand-dark-purple'>
          {isZh ? 'EN' : '中文'}
        </span>
      </button>
    )
  }

  return (
    <button
      type='button'
      onClick={handleToggle}
      title={isZh ? 'Switch to English' : '切换至中文'}
      aria-label={isZh ? 'Switch to English' : '切换至中文'}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wide border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
        isTransparent
          ? 'border-white/35 bg-white/10 text-white hover:bg-white/20 hover:border-brand-gold'
          : 'border-brand-purple-200 bg-brand-purple-50 text-brand-purple-700 hover:bg-brand-purple-800 hover:text-white dark:border-brand-dark-purple-border dark:bg-brand-purple-900/50 dark:text-brand-dark-purple dark:hover:bg-brand-dark-gold dark:hover:text-brand-ink'
      }`}>
      <i className='fas fa-globe text-[11px]' />
      <span>{isZh ? 'EN' : '中文'}</span>
    </button>
  )
}
