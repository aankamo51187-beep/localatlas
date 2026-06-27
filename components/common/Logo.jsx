import { MapPin } from 'lucide-react'
import Link from 'next/link'

export default function Logo({ variant = 'light' }) {
  const color = variant === 'light' ? 'text-white' : 'text-slate-900'
  return (
    <Link href="/" className="flex items-center gap-2 group select-none">
      <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform">
        <MapPin className="h-4 w-4" strokeWidth={2.5} fill="white" />
      </span>
      <span className={`font-display text-xl font-bold tracking-tight ${color}`}>
        Local<span className="text-blue-500">Atlas</span>
      </span>
    </Link>
  )
}
