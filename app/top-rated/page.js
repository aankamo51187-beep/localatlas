'use client'

import { useMemo, useState } from 'react'
import { Search, Star } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PlaceCard from '@/components/cards/PlaceCard'
import { Input } from '@/components/ui/input'
import { TOP_RATED, CATEGORIES } from '@/data'

const CAT_NAMES = ['All', ...CATEGORIES.filter(c => c.slug !== 'more').map(c => c.name)]

export default function TopRatedPage() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('rating')

  const items = useMemo(() => {
    let list = TOP_RATED.map(it => ({
      ...it,
      address: it.location,
      open: true,
      verified: true,
    }))
    list = list.filter(it =>
      it.name.toLowerCase().includes(q.toLowerCase()) ||
      it.location.toLowerCase().includes(q.toLowerCase())
    )
    if (cat !== 'All') list = list.filter(it => it.category === cat)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    else if (sort === 'reviews') list = [...list].sort((a, b) => b.reviews - a.reviews)
    else if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [q, cat, sort])

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="relative overflow-hidden hero-bg text-white pt-28 pb-14">
        <div className="absolute -top-40 -right-32 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[120px] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-amber-200 mb-4">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" /> Highest rated
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Top Rated <span className="text-blue-400">Places</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
              The highest-rated businesses on LocalAtlas — loved by thousands of locals and visitors alike.
            </p>
          </div>

          <div className="mt-8 max-w-2xl mx-auto p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search top rated places..." className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm" />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} className="h-11 px-3 rounded-xl bg-slate-100 text-slate-800 text-sm border-0 focus:outline-none cursor-pointer">
              <option value="rating">Sort: Rating</option>
              <option value="reviews">Most reviewed</option>
              <option value="name">A → Z</option>
            </select>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">{items.length} top rated places</h2>
              <p className="text-sm text-slate-500 mt-1">Sorted by community rating across all 50 states.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CAT_NAMES.map(c => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                    cat === c
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >{c}</button>
              ))}
            </div>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20 text-slate-500 text-sm">No top rated places match your filters.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {items.map(p => <PlaceCard key={p.id} place={p} />)}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
