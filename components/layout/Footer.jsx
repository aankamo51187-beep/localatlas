'use client'

import Link from 'next/link'
import { Twitter, Instagram, Facebook, Linkedin, Globe2 } from 'lucide-react'
import Logo from '@/components/common/Logo'
import { FOOTER_COLS } from '@/data'

export default function Footer() {
  return (
    <footer className="footer-bg text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 text-sm text-slate-400 max-w-sm leading-relaxed">
              Discover places. Explore cities. Support local businesses. All across the USA.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="h-9 w-9 rounded-full bg-white/5 border border-white/10 grid place-items-center hover:bg-blue-600 hover:border-blue-600 transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-xs text-slate-500">
              <Globe2 className="h-3.5 w-3.5 text-emerald-400" /> Powered by <a href="https://www.openstreetmap.org" className="underline hover:text-slate-300">OpenStreetMap</a> contributors
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {FOOTER_COLS.map(col => (
              <div key={col.title}>
                <h4 className="font-display font-semibold text-white text-sm tracking-tight">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map(link => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-slate-400 hover:text-blue-400 transition">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} LocalAtlas, Inc. All rights reserved.</p>
          <p className="text-xs text-slate-500">Built with care · v1.0</p>
        </div>
      </div>
    </footer>
  )
}
