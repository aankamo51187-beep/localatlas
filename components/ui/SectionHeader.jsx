import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function SectionHeader({ title, subtitle, action, actionHref = '#', children, eyebrow }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8 flex-wrap">
      <div>
        {eyebrow && (
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-600 mb-2">{eyebrow}</div>
        )}
        <h2 className="font-display text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-tight text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-slate-500 max-w-2xl">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {children}
        {action && (
          <Link
            href={actionHref}
            className="group inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded"
          >
            {action}
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  )
}
