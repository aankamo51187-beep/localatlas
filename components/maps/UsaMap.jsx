'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel } from 'lucide-react'

/*
  Real USA SVG (from simplemaps.com, free for commercial use) is served from /public/usa.svg.
  Viewbox: 1000 x 259. We pin cities by their approximate position in that coordinate system.
*/

const PINS = [
  { id: 'sea', name: 'Seattle',       x: 95,  y: 28,  icon: 'hotel',      color: '#3B82F6' },
  { id: 'sf',  name: 'San Francisco', x: 55,  y: 122, icon: 'park',       color: '#22C55E' },
  { id: 'la',  name: 'Los Angeles',   x: 105, y: 165, icon: 'restaurant', color: '#F97316' },
  { id: 'phx', name: 'Phoenix',       x: 195, y: 180, icon: 'gas',        color: '#A855F7' },
  { id: 'den', name: 'Denver',        x: 340, y: 122, icon: 'gas',        color: '#0EA5E9' },
  { id: 'dal', name: 'Dallas',        x: 490, y: 190, icon: 'restaurant', color: '#EF4444' },
  { id: 'hou', name: 'Houston',       x: 520, y: 215, icon: 'gas',        color: '#A855F7' },
  { id: 'chi', name: 'Chicago',       x: 615, y: 95,  icon: 'restaurant', color: '#EF4444' },
  { id: 'atl', name: 'Atlanta',       x: 720, y: 185, icon: 'park',       color: '#22C55E' },
  { id: 'mia', name: 'Miami',         x: 820, y: 246, icon: 'hotel',      color: '#3B82F6' },
  { id: 'dc',  name: 'Washington DC', x: 830, y: 122, icon: 'hospital',   color: '#EF4444' },
  { id: 'nyc', name: 'New York',      x: 868, y: 90,  icon: 'hospital',   color: '#EC4899' },
  { id: 'bos', name: 'Boston',        x: 905, y: 70,  icon: 'restaurant', color: '#F97316' },
]

const ICONS = { restaurant: UtensilsCrossed, hotel: Hotel, hospital: HeartPulse, park: Trees, gas: Fuel }

const ROUTES = [
  ['sea', 'sf'], ['sf', 'la'], ['la', 'phx'], ['phx', 'den'], ['den', 'chi'],
  ['chi', 'nyc'], ['nyc', 'bos'], ['nyc', 'dc'], ['dc', 'atl'], ['atl', 'mia'],
  ['hou', 'atl'], ['dal', 'hou'], ['den', 'dal'],
]

// Map viewbox dimensions
const VB_W = 1000
const VB_H = 259

function curve(a, b, lift = 16) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2 - lift
  return `M${a.x},${a.y} Q ${mx},${my} ${b.x},${b.y}`
}

const pinById = Object.fromEntries(PINS.map(p => [p.id, p]))

export default function UsaMap() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative w-full h-full" role="img" aria-label="Map of the United States with location pins">
      {/* Soft ambient glow behind map */}
      <div className="absolute inset-0 grid place-items-center pointer-events-none" aria-hidden="true">
        <div className="h-3/4 w-3/4 rounded-full bg-blue-500/15 blur-3xl" />
      </div>

      {/* The real USA map (loaded as a regular img element to leverage browser SVG rendering) */}
      <div className="relative w-full h-full grid place-items-center">
        <div className="relative w-full" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/usa.svg"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute inset-0 w-full h-full select-none pointer-events-none"
            style={{ filter: 'drop-shadow(0 0 12px rgba(59,130,246,0.35))' }}
          />

          {/* Routes + glow overlay using same viewBox so coordinates align */}
          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0" />
                <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
              </linearGradient>
              <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g stroke="url(#routeGrad)" strokeWidth="0.9" strokeLinecap="round" fill="none" filter="url(#softGlow)">
              {ROUTES.map(([a, b], i) => (
                <motion.path
                  key={i}
                  d={curve(pinById[a], pinById[b])}
                  initial={reduceMotion ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 1.0, ease: 'easeOut' }}
                />
              ))}
            </g>

            <g stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="0.5" strokeDasharray="2 3" fill="none">
              <path d={curve(pinById.sea, pinById.bos, 35)} />
              <path d={curve(pinById.sf, pinById.mia, 60)} />
            </g>
          </svg>

          {/* Pin overlay positioned by percentage of the same coordinate system */}
          {PINS.map((pin, i) => {
            const Icon = ICONS[pin.icon]
            return (
              <motion.div
                key={pin.id}
                initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, y: -10, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.45 + i * 0.1, duration: 0.5, ease: 'easeOut' }}
                className="absolute -translate-x-1/2 -translate-y-full"
                style={{ left: `${(pin.x / VB_W) * 100}%`, top: `${(pin.y / VB_H) * 100}%` }}
              >
                <div className="relative" title={pin.name}>
                  <span className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full shadow-lg ring-2 ring-white/30" style={{ background: pin.color }}>
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 h-2.5 w-2.5 rotate-45" style={{ background: pin.color }} />
                  {!reduceMotion && (
                    <span className="absolute -inset-1 rounded-full motion-safe:animate-ping" style={{ background: pin.color, opacity: 0.22 }} />
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
