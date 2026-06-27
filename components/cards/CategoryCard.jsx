import Link from 'next/link'

export default function CategoryCard({ category, icon: Icon, href }) {
  return (
    <Link
      href={href}
      className="group relative flex h-full flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200 px-3 py-6 shadow-soft transition-all duration-300 ease-out motion-safe:hover:-translate-y-1 hover:shadow-cardHover hover:border-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 min-h-[152px]"
      aria-label={`${category.name}, ${category.count}`}
    >
      <span
        className="h-12 w-12 rounded-2xl grid place-items-center mb-3 transition-all duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-3"
        style={{ background: `${category.color}14` }}
      >
        <Icon className="h-5 w-5" style={{ color: category.color }} strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="font-semibold text-[13px] text-slate-900 leading-tight">{category.name}</div>
      <div className="text-[11px] text-slate-500 mt-1">{category.count}</div>
    </Link>
  )
}
