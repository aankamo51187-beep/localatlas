'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Logo from '@/components/common/Logo'
import { NAV_LINKS } from '@/data'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav border-b border-white/10' : 'bg-transparent'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map(item => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition ${active ? 'text-white' : 'text-slate-300 hover:text-white'}`}
                >
                  {item.label}
                  {active && <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-blue-500" />}
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Button asChild variant="outline" className="h-9 rounded-lg border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild className="h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/30">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>

          <button
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 space-y-1 border-t border-white/10 pt-3">
            {NAV_LINKS.map(item => (
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="block px-3 py-2 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-lg">{item.label}</Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Button asChild variant="outline" className="flex-1 rounded-lg border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white">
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
