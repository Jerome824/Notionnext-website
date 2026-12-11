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
      className={`cursor-pointer inline-block rounded-full duration-200
        mr-1.5 py-0.5 px-2.5 text-xs whitespace-nowrap border ${
          selected
            ? 'bg-brand-purple text-brand-gold border-brand-purple'
            : 'bg-brand-purple/8 text-brand-purple border-brand-purple/20 hover:bg-brand-purple hover:text-white dark:bg-brand-purple/50 dark:text-brand-dark-ink dark:border-brand-gold/30'
        }`}>

      <div className='font-medium'>{selected && <i className='mr-1 fa-tag'/>} {label + (tag.count ? `(${tag.count})` : '')} </div>

    </SmartLink>
  )
}

export default TagItemMini
