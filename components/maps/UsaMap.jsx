'use client'

import { motion } from 'framer-motion'
import { UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, MapPin } from 'lucide-react'

// Simplified US map silhouette (stylized SVG path approximation)
const USA_PATH = "M70,170 C70,150 90,125 130,115 L170,108 L210,112 L250,100 L290,92 L340,82 L390,72 L430,68 L470,72 L510,82 L550,92 L595,108 L630,128 L660,150 L680,172 L685,200 L678,232 L665,260 L640,288 L605,310 L565,320 L520,328 L470,340 L430,348 L390,358 L350,365 L310,360 L270,352 L230,342 L195,328 L160,310 L130,288 L105,260 L85,228 Z M620,300 L645,330 L660,358 L650,380 L640,378 L625,355 L615,330 Z M460,355 L450,388 L470,398 L490,388 L482,360 Z"

const MAP_PINS = [
  { x: '14%', y: '52%', icon: 'restaurant', color: '#A855F7', delay: 0 },
  { x: '22%', y: '32%', icon: 'park', color: '#22C55E', delay: 0.4 },
  { x: '34%', y: '38%', icon: 'gas', color: '#9333EA', delay: 0.8 },
  { x: '45%', y: '24%', icon: 'hotel', color: '#3B82F6', delay: 1.2 },
  { x: '58%', y: '36%', icon: 'hospital', color: '#EF4444', delay: 1.6 },
  { x: '76%', y: '28%', icon: 'gas', color: '#F97316', delay: 2.0 },
  { x: '82%', y: '52%', icon: 'restaurant', color: '#EF4444', delay: 2.4 },
  { x: '70%', y: '64%', icon: 'park', color: '#22C55E', delay: 0.6 },
  { x: '48%', y: '70%', icon: 'park', color: '#10B981', delay: 1.0 },
  { x: '30%', y: '64%', icon: 'hospital', color: '#EF4444', delay: 1.4 },
]

const ICONS = {
  restaurant: UtensilsCrossed,
  hotel: Hotel,
  hospital: HeartPulse,
  park: Trees,
  gas: Fuel,
}

export default function UsaMap() {
  // generate constellation dots
  const dots = Array.from({ length: 130 }, (_, i) => ({
    cx: 60 + Math.random() * 620,
    cy: 80 + Math.random() * 280,
    r: Math.random() * 1.2 + 0.4,
    o: Math.random() * 0.6 + 0.2,
    key: i,
  }))

  return (
    <div className="relative w-full h-full">
      <svg viewBox="0 0 760 420" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#1e3a8a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0b1736" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mapFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e40af" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="mapStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Glow background */}
        <ellipse cx="380" cy="220" rx="360" ry="190" fill="url(#mapGlow)" />

        {/* USA shape */}
        <path d={USA_PATH} fill="url(#mapFill)" stroke="url(#mapStroke)" strokeWidth="1.2" />

        {/* Constellation lines (network) */}
        <g stroke="#60a5fa" strokeOpacity="0.18" strokeWidth="0.6">
          <line x1="120" y1="190" x2="230" y2="160" />
          <line x1="230" y1="160" x2="340" y2="190" />
          <line x1="340" y1="190" x2="450" y2="150" />
          <line x1="450" y1="150" x2="560" y2="180" />
          <line x1="560" y1="180" x2="640" y2="160" />
          <line x1="120" y1="190" x2="180" y2="260" />
          <line x1="180" y1="260" x2="280" y2="280" />
          <line x1="280" y1="280" x2="380" y2="300" />
          <line x1="380" y1="300" x2="500" y2="280" />
          <line x1="500" y1="280" x2="620" y2="260" />
          <line x1="230" y1="160" x2="280" y2="280" />
          <line x1="450" y1="150" x2="500" y2="280" />
          <line x1="340" y1="190" x2="380" y2="300" />
        </g>

        {/* Constellation dots */}
        <g>
          {dots.map(d => (
            <circle key={d.key} cx={d.cx} cy={d.cy} r={d.r} fill="#bfdbfe" opacity={d.o} />
          ))}
        </g>
      </svg>

      {/* Floating pin badges */}
      {MAP_PINS.map((pin, i) => {
        const Icon = ICONS[pin.icon]
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -12, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: pin.delay, duration: 0.6, ease: 'easeOut' }}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: pin.x, top: pin.y }}
          >
            <div className="relative">
              <div className="relative h-9 w-9 rounded-full grid place-items-center shadow-lg ring-2 ring-white/30" style={{ background: pin.color }}>
                <Icon className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <div className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 h-3 w-3 rotate-45" style={{ background: pin.color }} />
              <span className="absolute -inset-1 rounded-full animate-ping" style={{ background: pin.color, opacity: 0.25 }} />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
