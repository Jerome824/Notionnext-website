import { useGlobal } from '@/lib/global'
import dynamic from 'next/dynamic'

const NotionPage = dynamic(() => import('@/components/NotionPage'))

const Announcement = ({ notice }) => {
  const { locale } = useGlobal()
  if (!notice || Object.keys(notice).length === 0) {
    return <></>
  }
  return <div className="px-3 w-full">
        <div
            data-aos="zoom-in"
            data-aos-duration="500"
            data-aos-once="true"
            data-aos-anchor-placement="top-bottom"
            className="mb-4 p-2 overflow-auto shadow-sm border border-brand-line dark:border-brand-dark-line rounded-xl bg-brand-surface dark:bg-brand-dark-surface">
            <div className="text-sm flex flex-nowrap justify-between">
                <div className="font-light text-brand-ink-soft dark:text-brand-dark-ink">
                    <i className="mx-2 fas fa-bullhorn" />{notice?.title || locale.COMMON.ANNOUNCEMENT}
                </div>
            </div>
            {notice && (<div id="announcement-content">
                <NotionPage post={notice} className='text-center ' />
            </div>)}
        </div>
    </div>
}
export default Announcement
