import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { translateLabel } from '../utils/bilingual'

const TagItemMiddle = ({ tag, selected = false }) => {
  const { lang } = useGlobal()
  const label = translateLabel(tag.name, lang)
  return (
    <SmartLink
      href={selected ? '/' : `/tag/${encodeURIComponent(tag.name)}`}
      passHref
      className={`inline-block max-w-full cursor-pointer break-words rounded-full px-3.5 py-1 text-sm leading-5 duration-200 active:scale-[0.98] border ${
        selected
          ? 'bg-brand-ink text-brand-gold border-brand-ink dark:bg-brand-dark-gold dark:text-brand-ink dark:border-brand-dark-gold'
          : 'bg-brand-purple-700 text-white border-brand-purple-700 hover:bg-brand-purple-800 dark:bg-brand-purple-600 dark:border-brand-dark-purple-border dark:hover:bg-brand-purple-700'
      }`}
    >
      <span className='font-normal'>
        {selected && <i className='mr-1 fas fa-tag' />}
        {label + (tag.count ? ` (${tag.count})` : '')}
      </span>
    </SmartLink>
  )
}

export default TagItemMiddle
