'use client'

import { motion, useReducedMotion } from 'framer-motion'

/*
  Real USA SVG (from simplemaps.com, free for commercial use) served from /public/usa.svg.
  Viewbox of source: 1000 x 259.

  We render the map as <img> for crisp SVG drawing, then overlay routes + pins inside
  a single SVG sharing the SAME viewBox so everything scales proportionally. Pin icons
  are drawn as compact inline SVG shapes (no Lucide HTML) so their size never desyncs
  from the map.
*/

const VB_W = 1000
const VB_H = 259

const PINS = [
  { id: 'sea', name: 'Seattle',       x: 92,  y: 32,  icon: 'hotel',      color: '#3B82F6' },
  { id: 'sf',  name: 'San Francisco', x: 50,  y: 120, icon: 'park',       color: '#22C55E' },
  { id: 'la',  name: 'Los Angeles',   x: 102, y: 162, icon: 'restaurant', color: '#F97316' },
  { id: 'phx', name: 'Phoenix',       x: 195, y: 178, icon: 'gas',        color: '#A855F7' },
  { id: 'den', name: 'Denver',        x: 348, y: 118, icon: 'gas',        color: '#0EA5E9' },
  { id: 'dal', name: 'Dallas',        x: 490, y: 192, icon: 'restaurant', color: '#EF4444' },
  { id: 'hou', name: 'Houston',       x: 528, y: 218, icon: 'gas',        color: '#A855F7' },
  { id: 'chi', name: 'Chicago',       x: 612, y: 96,  icon: 'restaurant', color: '#EF4444' },
  { id: 'atl', name: 'Atlanta',       x: 728, y: 178, icon: 'park',       color: '#22C55E' },
  { id: 'mia', name: 'Miami',         x: 820, y: 240, icon: 'hotel',      color: '#3B82F6' },
  { id: 'dc',  name: 'Washington DC', x: 830, y: 118, icon: 'hospital',   color: '#EF4444' },
  { id: 'nyc', name: 'New York',      x: 866, y: 90,  icon: 'hospital',   color: '#EC4899' },
  { id: 'bos', name: 'Boston',        x: 906, y: 70,  icon: 'restaurant', color: '#F97316' },
]

// Compact inline SVG icon paths (24x24 viewBox) — drawn as white strokes inside the marker circles.
const ICON_PATHS = {
  restaurant: 'M6.5 3v18M11 3l-1 6a3 3 0 0 0 3 3v9M17.5 3l-1 18M16 7c0 1.6 1.4 3 3 3M19 3v18',
  hotel:      'M3 18V8h14a4 4 0 0 1 4 4v6M3 13h18M7 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  hospital:   'M19 9a7 7 0 1 1-14 0c0-3.9 5-7 7-9 2 2 7 5.1 7 9zM12 7v6M9 10h6',
  park:       'M12 19v3M7 14l5-8 5 8H7zM4 19h16',
  gas:        'M3 21h12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16zM3 9h12M15 11h2a2 2 0 0 1 2 2v4a1 1 0 1 0 2 0V8l-3-3',
}

const ROUTES = [
  ['sea', 'sf'], ['sf', 'la'], ['la', 'phx'], ['phx', 'den'], ['den', 'chi'],
  ['chi', 'nyc'], ['nyc', 'bos'], ['nyc', 'dc'], ['dc', 'atl'], ['atl', 'mia'],
  ['hou', 'atl'], ['dal', 'hou'], ['den', 'dal'],
]

function curve(a, b, lift = 12) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2 - lift
  return `M${a.x},${a.y} Q ${mx},${my} ${b.x},${b.y}`
}

const pinById = Object.fromEntries(PINS.map(p => [p.id, p]))

export default function UsaMap() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative w-full" role="img" aria-label="Map of the United States with location pins">
      {/* The container keeps the map's natural aspect ratio so width fills the column */}
      <div className="relative w-full" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
        {/* Ambient glow behind map */}
        <div className="absolute inset-0 grid place-items-center pointer-events-none" aria-hidden="true">
          <div className="h-[140%] w-[110%] -translate-y-2 rounded-full bg-blue-500/15 blur-3xl" />
        </div>

        {/* Real USA SVG as background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/usa.svg"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 w-full h-full select-none pointer-events-none"
          style={{ filter: 'drop-shadow(0 0 18px rgba(59,130,246,0.45))' }}
        />

        {/* Overlay SVG sharing the same viewBox — routes AND pins inside, so they scale together */}
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0" />
              <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.8" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Routes */}
          <g stroke="url(#routeGrad)" strokeWidth="0.7" strokeLinecap="round" fill="none" filter="url(#softGlow)">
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

          {/* Coast-to-coast dashed highlights */}
          <g stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="0.4" strokeDasharray="1.5 2.5" fill="none">
            <path d={curve(pinById.sea, pinById.bos, 26)} />
            <path d={curve(pinById.sf, pinById.mia, 45)} />
          </g>

          {/* PINS as SVG groups — they will scale with the map */}
          {PINS.map((pin, i) => (
            <motion.g
              key={pin.id}
              initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45 + i * 0.09, duration: 0.5, ease: 'easeOut' }}
              style={{ transformOrigin: `${pin.x}px ${pin.y}px`, transformBox: 'fill-box' }}
            >
              {/* Pulse ring */}
              {!reduceMotion && (
                <motion.circle
                  cx={pin.x}
                  cy={pin.y - 9}
                  r="10"
                  fill={pin.color}
                  opacity="0.25"
                  initial={{ scale: 0.8, opacity: 0.4 }}
                  animate={{ scale: 1.7, opacity: 0 }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: i * 0.15 }}
                  style={{ transformOrigin: `${pin.x}px ${pin.y - 9}px`, transformBox: 'fill-box' }}
                />
              )}

              {/* Pin teardrop */}
              <path
                d={`M${pin.x},${pin.y} L${pin.x - 2.3},${pin.y - 4.5} L${pin.x + 2.3},${pin.y - 4.5} Z`}
                fill={pin.color}
              />
              {/* Pin head circle */}
              <circle cx={pin.x} cy={pin.y - 10} r="7.2" fill={pin.color} stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
              {/* Icon — drawn at small scale, centered on circle */}
              <g
                transform={`translate(${pin.x - 4.2} ${pin.y - 14.2}) scale(0.35)`}
                fill="none"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={ICON_PATHS[pin.icon]} />
              </g>
            </motion.g>
          ))}
        </svg>
      </div>
    </div>
  )
}
