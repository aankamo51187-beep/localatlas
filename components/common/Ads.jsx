// Advertisement placeholder components.
// Initially hidden — expose a `show` prop so Google AdSense (or any ad SDK) can be
// enabled later without redesigning any layout.
//
// Usage: <AdBanner show={false} /> | <AdSidebar show={false} />

export function AdBanner({ show = false, className = '' }) {
  if (!show) return null
  return (
    <div
      role="complementary"
      aria-label="Advertisement"
      className={`w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs uppercase tracking-widest grid place-items-center py-6 ${className}`}
    >
      Ad Banner — 728×90
    </div>
  )
}

export function AdRectangle({ show = false, className = '' }) {
  if (!show) return null
  return (
    <div
      role="complementary"
      aria-label="Advertisement"
      className={`w-full max-w-xs aspect-[300/250] rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs uppercase tracking-widest grid place-items-center ${className}`}
    >
      Ad — 300×250
    </div>
  )
}

export function AdInFeed({ show = false, className = '' }) {
  if (!show) return null
  return (
    <div
      role="complementary"
      aria-label="Sponsored content"
      className={`w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs uppercase tracking-widest grid place-items-center py-10 ${className}`}
    >
      Sponsored — In-Feed Ad
    </div>
  )
}

export function AdSidebar({ show = false, className = '' }) {
  if (!show) return null
  return (
    <aside
      aria-label="Sidebar advertisement"
      className={`w-full max-w-[300px] rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 text-xs uppercase tracking-widest grid place-items-center py-24 sticky top-24 ${className}`}
    >
      Sidebar Ad — 300×600
    </aside>
  )
}
