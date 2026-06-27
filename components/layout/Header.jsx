'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/data'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group select-none">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/30 group-hover:scale-105 transition-transform">
              <MapPin className="h-4 w-4" strokeWidth={2.5} fill="white" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-slate-900">
              Local<span className="text-blue-600">Atlas</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map(item => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition ${active ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'}`}
                >
                  {item.label}
                  {active && <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-blue-600" />}
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Button asChild variant="outline" className="h-9 rounded-lg border-slate-300 text-slate-800 hover:bg-slate-50">
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild className="h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/30">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>

          <button
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 space-y-1 border-t border-slate-200 pt-3">
            {NAV_LINKS.map(item => (
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg">{item.label}</Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Button asChild variant="outline" className="flex-1 rounded-lg border-slate-300 text-slate-800 hover:bg-slate-50">
                <Link href="/login">Log In</Link>
              </Button>
              <Button asChild className="flex-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
