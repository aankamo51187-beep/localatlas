import Link from 'next/link'
import { MapPin, BadgeCheck } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Rating from '@/components/ui/Rating'
import FavoriteButton from '@/components/ui/FavoriteButton'

export default function PlaceCard({ place, priority = false }) {
  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft transition-all duration-300 ease-out motion-safe:hover:-translate-y-1.5 hover:shadow-cardHover focus-within:ring-2 focus-within:ring-blue-500">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={place.image}
          alt={`${place.name} — ${place.category} in ${place.location}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" aria-hidden="true" />

        <div className="absolute top-3 left-3 right-14 flex flex-col items-start gap-1.5">
          {place.open ? (
            <Badge tone="open">
              <span className="h-1.5 w-1.5 rounded-full bg-white motion-safe:animate-pulse" aria-hidden="true" /> Open Now
            </Badge>
          ) : (
            <Badge tone="closed">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" aria-hidden="true" /> Closed
            </Badge>
          )}
          {place.verified && (
            <Badge tone="verified" aria-label="Verified business">
              <BadgeCheck className="h-3 w-3" aria-hidden="true" /> Verified
            </Badge>
          )}
        </div>

        <FavoriteButton className="absolute top-3 right-3" label={`Save ${place.name} to favorites`} />

        <div className="absolute bottom-3 left-3">
          <Badge tone="default">{place.category}</Badge>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display font-bold text-base text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
            <Link href={`/places/${place.id}`} className="focus:outline-none after:absolute after:inset-0">{place.name}</Link>
          </h3>
          <Rating value={place.rating} reviews={place.reviews} />
        </div>
        <div className="mt-1.5 text-xs text-slate-500 flex items-center gap-1">
          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{place.address || place.location}</span>
        </div>
      </div>
    </article>
  )
}
