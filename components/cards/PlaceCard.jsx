'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, MapPin, Star } from 'lucide-react'

export default function PlaceCard({ place }) {
  const [fav, setFav] = useState(false)
  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={place.image} alt={place.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        {place.open && (
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500 text-white text-[11px] font-semibold shadow-md">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> Open Now
          </div>
        )}
        {!place.open && (
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-semibold backdrop-blur">
            Closed
          </div>
        )}
        <button
          aria-label="Favorite"
          onClick={() => setFav(v => !v)}
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/95 backdrop-blur grid place-items-center shadow-md hover:scale-110 transition"
        >
          <Heart className={`h-4 w-4 ${fav ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-display font-bold text-base text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
          <Link href={`/places/${place.id}`} className="after:absolute after:inset-0">{place.name}</Link>
        </h3>
        <div className="mt-1 text-xs text-slate-500 flex items-center gap-1">
          <span className="text-slate-600 font-medium">{place.category}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {place.location}</span>
        </div>
        <div className="mt-2 inline-flex items-center gap-1 text-xs">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-bold text-slate-900">{place.rating}</span>
          <span className="text-slate-500">({place.reviews >= 1000 ? (place.reviews / 1000).toFixed(1) + 'K' : place.reviews})</span>
        </div>
      </div>
    </article>
  )
}
