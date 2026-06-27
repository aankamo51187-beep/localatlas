'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'
import {
  UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, MoreHorizontal,
} from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'
import { CATEGORIES } from '@/data'

const ICON_MAP = { UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, MoreHorizontal }

function parseCount(str) {
  const n = parseFloat(str)
  if (str.includes('M')) return n * 1_000_000
  if (str.includes('K')) return n * 1_000
  return n
}

export default function CategoriesPage() {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('popular')
  const realCategories = CATEGORIES.filter(c => c.slug !== 'more')

  const list = useMemo(() => {
    let res = realCategories.filter(c => c.name.toLowerCase().includes(q.toLowerCase()))
    if (sort === 'name') res = [...res].sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'count') res = [...res].sort((a, b) => parseCount(b.count) - parseCount(a.count))
    return res
  }, [q, sort, realCategories])

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden hero-bg text-white pt-28 pb-14">
        <div className="absolute -top-40 -right-32 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[120px] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-blue-200 mb-4">
              <Search className="h-3.5 w-3.5" /> Browse by category
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              All <span className="text-blue-400">Categories</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
              Explore 300+ categories. Find restaurants, hotels, parks, schools and everything in between.
            </p>
          </div>

          <div className="mt-8 max-w-2xl mx-auto p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search categories..." className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm" />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} className="h-11 px-3 rounded-xl bg-slate-100 text-slate-800 text-sm border-0 focus:outline-none cursor-pointer">
              <option value="popular">Sort: Popular</option>
              <option value="name">A → Z</option>
              <option value="count">Most Places</option>
            </select>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">{list.length} categories</h2>
            <p className="text-sm text-slate-500 mt-1">Pick a category to explore places.</p>
          </div>

          {list.length === 0 ? (
            <div className="text-center py-20 text-slate-500 text-sm">No categories match “{q}”.</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
              {list.map(cat => {
                const Icon = ICON_MAP[cat.icon]
                return (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="group relative flex flex-col bg-white rounded-2xl border border-slate-200 p-5 shadow-soft transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-cardHover hover:border-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <span className="h-12 w-12 rounded-2xl grid place-items-center mb-4 transition-transform motion-safe:group-hover:scale-110" style={{ background: `${cat.color}14` }}>
                      {Icon && <Icon className="h-5 w-5" style={{ color: cat.color }} strokeWidth={2} aria-hidden="true" />}
                    </span>
                    <h3 className="font-display font-bold text-base text-slate-900">{cat.name}</h3>
                    <div className="text-xs text-slate-500 mt-1">{cat.count}</div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                      Explore <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
