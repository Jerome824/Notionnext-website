import Collapse from '@/components/Collapse'
import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { translateLabel } from '../utils/bilingual'

/**
 * 折叠菜单
 * @param {*} param0
 * @returns
 */
export const MenuItemCollapse = ({ link }) => {
  const { lang } = useGlobal()
  const [show, changeShow] = useState(false)
  const hasSubMenu = link?.subMenus?.length > 0
  const router = useRouter()

  const [isOpen, changeIsOpen] = useState(false)

  const toggleShow = () => {
    changeShow(!show)
  }

  const toggleOpenSubMenu = () => {
    changeIsOpen(!isOpen)
  }

  if (!link || !link.show) {
    return null
  }

  const selected = router.pathname === link.href || router.asPath === link.href

  return (
    <>
      <div
        onClick={toggleShow}
        className={
          'py-2.5 px-5 duration-200 text-base justify-between hover:bg-brand-purple-800 hover:text-white hover:shadow-brand-sm active:scale-[0.99] cursor-pointer font-normal flex flex-nowrap items-center ' +
          (selected
            ? 'bg-brand-purple-700 text-white '
            : ' text-brand-ink dark:text-brand-dark-ink ')
        }>
        {!hasSubMenu && (
          <SmartLink href={link?.href} target={link?.target}>
            <div className='my-auto items-center justify-between flex '>
              {link.icon && (
                <i className={`${link.icon} w-4 mr-6 text-center`} />
              )}
              <div>{translateLabel(link.name, lang)}</div>
            </div>
            {link.slot}
          </SmartLink>
        )}

        {hasSubMenu && (
          <div
            onClick={hasSubMenu ? toggleOpenSubMenu : null}
            className='my-auto items-center w-full justify-between flex '>
            <div className=''>
              <i className={`${link.icon} w-4 mr-6 text-center`} />
              {translateLabel(link?.name, lang)}
            </div>
            <i
              className={`px-2 fas fa-chevron-left transition-all duration-200 ${isOpen ? '-rotate-90' : ''}`}></i>
          </div>
        )}
      </div>

      {/* 折叠子菜单 */}
      {hasSubMenu && (
        <Collapse isOpen={isOpen}>
          {link.subMenus.map((sLink, index) => {
            return (
              <div
                key={index}
                className='cursor-pointer whitespace-nowrap dark:text-brand-dark-ink w-full font-normal dark:bg-brand-dark-surface text-left px-5 justify-start bg-brand-surface-alt hover:bg-brand-purple-800 dark:hover:bg-brand-purple-700 active:bg-brand-purple-900 hover:text-white tracking-wide transition-all duration-200 border-b border-brand-line dark:border-brand-dark-line py-3 pr-6'>
                <SmartLink href={sLink.href} target={link?.target}>
                  <span className='text-sm'>
                    <i className={`${sLink.icon} w-4 mr-3 text-center`} />
                    {translateLabel(sLink.title, lang)}
                  </span>
                </SmartLink>
              </div>
            )
          })}
        </Collapse>
      )}
    </>
  )
}
