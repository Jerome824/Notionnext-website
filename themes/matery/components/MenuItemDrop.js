import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { useState } from 'react'
import { translateLabel } from '../utils/bilingual'
/**
 * 菜单
 * 支持二级展开的菜单
 */
export const MenuItemDrop = ({ link }) => {
  const { lang } = useGlobal()
  const [show, changeShow] = useState(false)
  const hasSubMenu = link?.subMenus?.length > 0

  if (!link || !link.show) {
    return null
  }

  return (
    <div
      onMouseOver={() => changeShow(true)}
      onMouseOut={() => changeShow(false)}>
      {!hasSubMenu && (
        <SmartLink
          href={link?.href}
          target={link?.target}
          className='menu-link pl-2 pr-4 no-underline tracking-wide pb-1 text-sm font-medium'>
          {link?.icon && <i className={link?.icon} />} {translateLabel(link?.name, lang)}
        </SmartLink>
      )}

      {hasSubMenu && (
        <>
          <div
            onClick={() => changeShow(true)}
            className='cursor-pointer menu-link pl-2 pr-4 no-underline tracking-wide pb-1 text-sm font-medium relative'>
            {link?.icon && <i className={link?.icon} />} {translateLabel(link?.name, lang)}
            <i
              className={`ml-2 fa fa-angle-down duration-300  ${show ? 'rotate-180' : 'rotate-0'}`}></i>
            {/* 主菜单下方的安全区域 */}
            {show && (
              <div className='absolute w-full h-3 -bottom-1 left-0 bg-transparent z-30'></div>
            )}
          </div>
        </>
      )}

      {/* 子菜单 */}
      {hasSubMenu && (
        <ul
          style={{ backdropFilter: 'blur(8px)' }}
          className={`${show ? 'visible opacity-100 top-12 pointer-events-auto' : 'invisible opacity-0 top-20 pointer-events-none'} shadow-brand-md overflow-hidden rounded-lg border border-brand-line dark:border-brand-dark-line bg-brand-surface dark:bg-brand-dark-surface transition-all duration-300 z-20 absolute block`}>
          {link.subMenus.map((sLink, index) => {
            return (
              <li
                key={index}
                className='cursor-pointer hover:bg-brand-purple-800 active:bg-brand-purple-900 text-brand-ink dark:text-brand-dark-ink hover:text-white tracking-wide transition-all duration-200 py-1.5 pr-6 pl-3'>
                <SmartLink href={sLink.href} target={link?.target}>
                  <span className='text-sm text-nowrap font-normal'>
                    {link?.icon && <i className={sLink?.icon}> &nbsp; </i>}
                    {translateLabel(sLink.title, lang)}
                  </span>
                </SmartLink>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
