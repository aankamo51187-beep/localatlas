'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'

export default function FavoriteButton({ initial = false, onChange, label = 'Add to favorites', className = '' }) {
  const [fav, setFav] = useState(initial)
  const handle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const next = !fav
    setFav(next)
    onChange?.(next)
  }
  return (
    <button
      type="button"
      onClick={handle}
      aria-label={label}
      aria-pressed={fav}
      className={`relative h-9 w-9 rounded-full bg-white/95 backdrop-blur grid place-items-center shadow-md transition will-change-transform motion-safe:hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${className}`}
    >
      <Heart
        className={`h-4 w-4 transition-colors ${fav ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`}
        aria-hidden="true"
      />
    </button>
  )
}
