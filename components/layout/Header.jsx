'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/data'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // Only enable the transparent-over-hero treatment on routes that have a dark hero (home + placeholder pages)
  const overlay = true

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || !overlay

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm'
          : 'bg-white/5 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group select-none">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/30 group-hover:scale-105 transition-transform">
              <MapPin className="h-4 w-4" strokeWidth={2.5} fill="white" />
            </span>
            <span className={`font-display text-xl font-bold tracking-tight transition-colors ${solid ? 'text-slate-900' : 'text-white'}`}>
              Local<span className={solid ? 'text-blue-600' : 'text-blue-400'}>Atlas</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map(item => {
              const active = pathname === item.href
              const baseColor = solid
                ? (active ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600')
                : (active ? 'text-white' : 'text-slate-200 hover:text-white')
              const underlineColor = solid ? 'bg-blue-600' : 'bg-blue-400'
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md ${baseColor}`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full origin-left transition-transform duration-300 ease-out ${underlineColor} ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Button
              asChild
              variant="outline"
              className={`h-9 rounded-lg transition-colors ${
                solid
                  ? 'border-slate-300 text-slate-800 bg-white hover:bg-slate-50'
                  : 'border-white/30 text-white bg-white/0 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild className="h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/30">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>

          <button
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
              solid ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className={`lg:hidden pb-4 space-y-1 border-t pt-3 ${solid ? 'border-slate-200' : 'border-white/10'}`}>
            {NAV_LINKS.map(item => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-lg ${
                  solid ? 'text-slate-700 hover:text-blue-600 hover:bg-slate-50' : 'text-slate-200 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Button asChild variant="outline" className={`flex-1 rounded-lg ${solid ? 'border-slate-300 text-slate-800 hover:bg-slate-50' : 'border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white'}`}>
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
