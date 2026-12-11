const Card = ({ children, headerSlot, className }) => {
  return <div className={className}>
    <>{headerSlot}</>
    <section className="shadow-brand-sm dark:text-brand-dark-ink border border-brand-line dark:border-brand-dark-line rounded-lg px-2 py-4 bg-brand-surface dark:bg-brand-dark-surface lg:duration-100">
        {children}
    </section>
  </div>
}
export default Card
