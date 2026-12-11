import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { translateLabel } from '../utils/bilingual'

const TagItemMini = ({ tag, selected = false }) => {
  const { lang } = useGlobal()
  const label = translateLabel(tag.name, lang)
  return (
    <SmartLink
      key={tag.name}
      href={selected ? '/' : `/tag/${encodeURIComponent(tag.name)}`}
      passHref
      className={`cursor-pointer inline-block rounded-full duration-200 active:scale-[0.98]
        mr-1.5 py-0.5 px-2.5 text-xs whitespace-nowrap border ${
          selected
            ? 'bg-brand-purple-700 text-brand-gold border-brand-purple-700'
            : 'bg-brand-purple-50 text-brand-purple-700 border-brand-purple-200 hover:bg-brand-purple-800 hover:text-white dark:bg-brand-purple-900/50 dark:text-brand-dark-purple dark:border-brand-dark-purple-border dark:hover:bg-brand-purple-700'
        }`}>

      <div className='font-medium'>{selected && <i className='mr-1 fa-tag'/>} {label + (tag.count ? `(${tag.count})` : '')} </div>

    </SmartLink>
  )
}

export default TagItemMini
