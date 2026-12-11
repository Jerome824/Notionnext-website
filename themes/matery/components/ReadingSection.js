import SmartLink from '@/components/SmartLink'
import { IconArrowRight } from '@tabler/icons-react'

const ReadingSection = ({
  children,
  description,
  href,
  icon: Icon,
  id,
  linkLabel,
  title
}) => {
  return (
    <section id={id} className='w-full scroll-mt-24 px-4 py-10'>
      <header className='mb-6 flex flex-col gap-4 border-b border-brand-line pb-5 dark:border-brand-dark-line sm:flex-row sm:items-end sm:justify-between'>
        <div className='flex min-w-0 items-start gap-3'>
          {Icon && (
            <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-line bg-brand-surface-alt text-brand-ink-soft shadow-brand-sm dark:border-brand-dark-line dark:bg-brand-dark-surface dark:text-brand-dark-ink-soft'>
              <Icon aria-hidden='true' size={20} stroke={1.8} />
            </span>
          )}
          <div className='min-w-0'>
            <h2 className='text-2xl font-semibold text-brand-ink dark:text-white'>
              {title}
            </h2>
            {description && (
              <p className='mt-1 max-w-2xl text-sm leading-6 text-brand-ink-soft dark:text-brand-dark-ink-soft'>
                {description}
              </p>
            )}
          </div>
        </div>
        {href && linkLabel && (
          <SmartLink
            href={href}
            className='inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand-purple-700 hover:text-brand-purple-800 active:scale-[0.98] transition-all dark:text-brand-dark-purple dark:hover:text-brand-dark-gold'
          >
            {linkLabel}
            <IconArrowRight aria-hidden='true' size={17} stroke={1.8} />
          </SmartLink>
        )}
      </header>
      {children}
    </section>
  )
}

export default ReadingSection
