import { Star } from 'lucide-react'

export default function Rating({ value, reviews, size = 'sm' }) {
  const display = reviews >= 1000 ? `${(reviews / 1000).toFixed(1)}K` : reviews
  const cls = size === 'sm' ? 'text-xs' : 'text-sm'
  return (
    <div className={`inline-flex items-center gap-1 ${cls}`} aria-label={`Rated ${value} out of 5 from ${reviews} reviews`}>
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
      <span className="font-bold text-slate-900">{value}</span>
      {typeof reviews === 'number' && <span className="text-slate-500">({display})</span>}
    </div>
  )
}
