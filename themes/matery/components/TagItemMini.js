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
            ? 'bg-[#461D6E] text-[#FDB927] border-[#461D6E]'
            : 'bg-[#461D6E]/8 text-[#461D6E] border-[#461D6E]/20 hover:bg-[#461D6E] hover:text-white dark:bg-[#461D6E]/50 dark:text-gray-100 dark:border-[#FDB927]/30'
        }`}>

      <div className='font-medium'>{selected && <i className='mr-1 fa-tag'/>} {label + (tag.count ? `(${tag.count})` : '')} </div>

    </SmartLink>
  )
}

export default TagItemMini
