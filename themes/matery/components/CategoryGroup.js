import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { translateLabel } from '../utils/bilingual'

const CategoryGroup = ({ currentCategory, categories }) => {
  const { lang } = useGlobal()
  if (!categories) {
    return <></>
  }
  return <>
    <div id='category-list' className='dark:border-gray-600 flex flex-wrap  mx-4'>
      {categories.map(category => {
        const selected = currentCategory === category.name
        return (
          <SmartLink
            key={category.name}
            href={`/category/${category.name}`}
            passHref
            className={(selected
              ? 'hover:text-white dark:hover:text-white bg-[#461D6E] text-white '
              : 'dark:text-gray-400 text-[#635F56] hover:text-white dark:hover:text-white hover:bg-[#461D6E]') +
              ' rounded-md text-sm w-full items-center duration-300 px-2 cursor-pointer py-1 font-normal'}>

            <div> <i className={`mr-2 fas ${selected ? 'fa-folder-open' : 'fa-folder'}`} />{translateLabel(category.name, lang)}({category.count})</div>

          </SmartLink>
        )
      })}
    </div>
  </>
}

export default CategoryGroup
