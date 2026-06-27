'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel } from 'lucide-react'

// Recognizable contiguous USA outline + Florida + Alaska + Hawaii.
// Hand-tuned simplified silhouette (viewBox 800x460). Coordinates approximate the major coastlines.
const USA_OUTLINE =
  // Continental US main path
  'M86,196 L96,170 L120,150 L150,140 L180,142 L210,138 L240,142 L268,140 L296,134 L322,128 L350,120 ' +
  'L378,114 L410,108 L444,104 L478,102 L508,104 L536,108 L562,114 L588,124 L610,138 L632,154 L650,170 ' +
  'L666,188 L678,206 L686,226 L690,246 L688,268 L682,288 L674,308 L660,326 L640,340 L616,350 L590,358 ' +
  'L558,366 L528,372 L500,378 L470,382 L440,386 L412,388 L384,390 L356,388 L330,384 L304,378 L282,370 ' +
  'L262,360 L246,348 L232,332 L218,316 L200,300 L184,282 L168,262 L150,242 L132,224 L110,212 Z ' +
  // Florida peninsula
  'M584,346 L596,366 L606,388 L614,410 L612,428 L602,432 L592,420 L584,398 L578,374 L578,354 Z ' +
  // Maine / Northeast jut
  'M662,144 L678,134 L688,138 L686,154 L676,162 L666,158 Z'

// Alaska + Hawaii as small inset shapes (bottom-left)
const ALASKA = 'M40,388 L62,376 L88,380 L104,392 L96,408 L78,414 L58,408 L42,402 Z'
const HAWAII_DOTS = [
  { cx: 158, cy: 410, r: 2.5 },
  { cx: 166, cy: 416, r: 2 },
  { cx: 174, cy: 422, r: 2 },
  { cx: 182, cy: 428, r: 1.6 },
]

// Pin positions are tuned roughly to actual city locations on the path above.
const PINS = [
  { id: 'sf', name: 'San Francisco', x: 116, y: 240, icon: 'park',       color: '#22C55E' },
  { id: 'la', name: 'Los Angeles',    x: 146, y: 288, icon: 'restaurant', color: '#F97316' },
  { id: 'sea', name: 'Seattle',       x: 138, y: 168, icon: 'hotel',      color: '#3B82F6' },
  { id: 'den', name: 'Denver',        x: 296, y: 246, icon: 'gas',        color: '#0EA5E9' },
  { id: 'hou', name: 'Houston',       x: 410, y: 332, icon: 'gas',        color: '#A855F7' },
  { id: 'chi', name: 'Chicago',       x: 446, y: 200, icon: 'restaurant', color: '#EF4444' },
  { id: 'mia', name: 'Miami',         x: 612, y: 410, icon: 'hotel',      color: '#3B82F6' },
  { id: 'atl', name: 'Atlanta',       x: 528, y: 296, icon: 'park',       color: '#22C55E' },
  { id: 'nyc', name: 'New York',      x: 622, y: 188, icon: 'hospital',   color: '#EF4444' },
  { id: 'bos', name: 'Boston',        x: 658, y: 168, icon: 'restaurant', color: '#F97316' },
]

const ICONS = {
  restaurant: UtensilsCrossed,
  hotel: Hotel,
  hospital: HeartPulse,
  park: Trees,
  gas: Fuel,
}

// Connecting routes (great-circle-ish curves) between major hubs
const ROUTES = [
  ['sea', 'sf'], ['sf', 'la'], ['la', 'den'], ['den', 'hou'], ['den', 'chi'],
  ['chi', 'nyc'], ['chi', 'atl'], ['atl', 'mia'], ['nyc', 'bos'], ['hou', 'mia'],
  ['sea', 'chi'], ['nyc', 'atl'],
]

function curvedPath(a, b, lift = 28) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2 - lift
  return `M${a.x},${a.y} Q ${mx},${my} ${b.x},${b.y}`
}

export default function UsaMap() {
  const reduceMotion = useReducedMotion()
  const pinById = Object.fromEntries(PINS.map(p => [p.id, p]))

  // Soft scattered light dots inside the silhouette area
  const dots = Array.from({ length: 90 }, (_, i) => {
    const seed = (i * 9301 + 49297) % 233280
    const r1 = (seed / 233280)
    const r2 = ((seed * 2654435761) % 233280) / 233280
    return {
      cx: 110 + r1 * 560,
      cy: 140 + r2 * 240,
      r: 0.5 + r1 * 1.2,
      o: 0.15 + r2 * 0.45,
    }
  })

  return (
    <div className="relative w-full h-full" role="img" aria-label="Map of the United States with location pins for major cities">
      <svg viewBox="0 0 800 460" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="mapBgGlow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#1e3a8a" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0b1736" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mapFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e40af" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="mapStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.0" />
          </linearGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Glow background */}
        <ellipse cx="400" cy="230" rx="380" ry="200" fill="url(#mapBgGlow)" />

        {/* Outline */}
        <path d={USA_OUTLINE} fill="url(#mapFill)" stroke="url(#mapStroke)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d={ALASKA}      fill="url(#mapFill)" stroke="url(#mapStroke)" strokeWidth="1.2" />
        {HAWAII_DOTS.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#bfdbfe" opacity="0.85" />
        ))}

        {/* Inner scattered dots */}
        <g>
          {dots.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#bfdbfe" opacity={d.o} />
          ))}
        </g>

        {/* Route lines */}
        <g stroke="url(#routeGrad)" strokeWidth="1.4" strokeLinecap="round" fill="none" filter="url(#softGlow)">
          {ROUTES.map(([a, b], i) => (
            <motion.path
              key={i}
              d={curvedPath(pinById[a], pinById[b])}
              initial={reduceMotion ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ delay: i * 0.18, duration: 1.1, ease: 'easeOut' }}
            />
          ))}
        </g>

        {/* Subtle dashed travel highlight */}
        <g stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="2 4" fill="none">
          <path d={curvedPath(pinById.sea, pinById.bos, 60)} />
          <path d={curvedPath(pinById.sf, pinById.mia, 60)} />
        </g>
      </svg>

      {/* Floating pin markers */}
      {PINS.map((pin, i) => {
        const Icon = ICONS[pin.icon]
        return (
          <motion.div
            key={pin.id}
            initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, y: -10, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.12, duration: 0.55, ease: 'easeOut' }}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${(pin.x / 800) * 100}%`, top: `${(pin.y / 460) * 100}%` }}
          >
            <div className="relative" title={pin.name}>
              <span
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full shadow-lg ring-2 ring-white/30"
                style={{ background: pin.color }}
              >
                <Icon className="h-4 w-4 text-white" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span
                className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 h-3 w-3 rotate-45"
                style={{ background: pin.color }}
              />
              {!reduceMotion && (
                <span
                  className="absolute -inset-1 rounded-full motion-safe:animate-ping"
                  style={{ background: pin.color, opacity: 0.22 }}
                />
              )}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
