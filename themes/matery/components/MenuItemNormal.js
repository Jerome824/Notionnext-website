import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'

export const MenuItemNormal = props => {
  const router = useRouter()

  const { link } = props
  const selected = router.pathname === link.href || router.asPath === link.href

  return (
    <SmartLink
      key={link.href}
      title={link.href}
      href={link.href}
      className={
        'py-2 px-5 duration-200 text-base justify-between hover:bg-brand-purple-800 hover:text-white hover:shadow-brand-sm active:scale-[0.99] cursor-pointer font-normal flex flex-nowrap items-center ' +
        (selected
          ? 'bg-brand-purple-700 text-white '
          : ' text-brand-ink dark:text-brand-dark-ink ')
      }>
      <div className='my-auto items-center justify-between flex '>
        <i className={`${link.icon} w-4 ml-3 mr-6 text-center`} />
        <div>{link.name}</div>
      </div>
      {link.slot}
    </SmartLink>
  )
}
