const Card = ({ children, headerSlot, className }) => {
  return <div className={className}>
    <>{headerSlot}</>
    <section className="drop-shadow-sm dark:text-gray-300 border border-[#E6E1D5] dark:border-gray-800 rounded-lg px-2 py-4 bg-white dark:bg-hexo-black-gray lg:duration-100">
        {children}
    </section>
  </div>
}
export default Card
