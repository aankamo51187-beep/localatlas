import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CityCard({ city, region }) {
  return (
    <Link
      href={`/cities/${city.slug}`}
      className="group relative rounded-2xl overflow-hidden shadow-soft transition-all duration-300 ease-out motion-safe:hover:-translate-y-1 hover:shadow-cardHover focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      aria-label={`${city.name}, ${city.state} — ${city.count} places`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={city.image}
          alt={`${city.name} skyline`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" aria-hidden="true" />
        {region && (
          <span className="absolute top-3 right-3 inline-flex items-center px-2 py-1 rounded-full bg-white/95 backdrop-blur text-[10px] font-semibold text-slate-700">{region}</span>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-display font-bold text-lg leading-tight tracking-tight">{city.name}</h3>
          <div className="text-[11px] text-white/75 mt-0.5">{city.state}</div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-white/85">{city.count} places</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-300 group-hover:text-blue-200 transition">
              Explore <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
