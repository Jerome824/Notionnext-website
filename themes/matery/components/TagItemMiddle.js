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
      className={`inline-block max-w-full cursor-pointer break-words rounded-full px-3.5 py-1 text-sm leading-5 duration-200 border ${
        selected
          ? 'bg-[#1B1917] text-[#FDB927] border-[#1B1917]'
          : 'bg-[#461D6E] text-white border-[#461D6E] hover:bg-[#351454]'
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
