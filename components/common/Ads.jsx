// Advertisement placeholder components.
// Initially hidden — expose a `show` prop so Google AdSense can be wired later
// without redesigning the layout.

export function AdBanner({ show = false, className = '' }) {
  if (!show) return null
  return (
    <div className={`w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs uppercase tracking-widest grid place-items-center py-6 ${className}`}>
      Ad Banner — 728×90
    </div>
  )
}

export function AdRectangle({ show = false, className = '' }) {
  if (!show) return null
  return (
    <div className={`w-full max-w-xs aspect-[300/250] rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs uppercase tracking-widest grid place-items-center ${className}`}>
      Ad — 300×250
    </div>
  )
}

export function AdInFeed({ show = false, className = '' }) {
  if (!show) return null
  return (
    <div className={`w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs uppercase tracking-widest grid place-items-center py-10 ${className}`}>
      Sponsored — In-Feed Ad
    </div>
  )
}
