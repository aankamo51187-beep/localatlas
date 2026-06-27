'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, MapPin, ArrowRight } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'
import { POPULAR_STATES } from '@/data'

const REGIONS = ['All Regions', 'Northeast', 'Midwest', 'South', 'West']
const REGION_MAP = {
  'New York': 'Northeast', 'Massachusetts': 'Northeast', 'Pennsylvania': 'Northeast',
  'Illinois': 'Midwest',
  'Florida': 'South', 'Texas': 'South', 'Georgia': 'South',
  'California': 'West', 'Washington': 'West', 'Colorado': 'West', 'Nevada': 'West', 'Arizona': 'West',
}

function parseCount(str) {
  const num = parseFloat(str)
  if (str.includes('M')) return num * 1_000_000
  if (str.includes('K')) return num * 1_000
  return num
}

export default function StatesPage() {
  const [q, setQ] = useState('')
  const [region, setRegion] = useState('All Regions')
  const [sort, setSort] = useState('popular')

  const states = useMemo(() => {
    let list = POPULAR_STATES.filter(s => s.name.toLowerCase().includes(q.toLowerCase()))
    if (region !== 'All Regions') {
      list = list.filter(s => REGION_MAP[s.name] === region)
    }
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'count') list = [...list].sort((a, b) => parseCount(b.count) - parseCount(a.count))
    return list
  }, [q, region, sort])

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
              <MapPin className="h-3.5 w-3.5" /> Explore by state
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Browse All <span className="text-blue-400">50 States</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
              From the Pacific coast to the Atlantic shore — discover local businesses, hidden gems and iconic places in every corner of America.
            </p>
          </div>

          <div className="mt-8 max-w-2xl mx-auto p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search by state name..."
                className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm"
              />
            </div>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="h-11 px-3 rounded-xl bg-slate-100 text-slate-800 text-sm border-0 focus:outline-none cursor-pointer"
            >
              <option value="popular">Sort: Popular</option>
              <option value="name">A → Z</option>
              <option value="count">Most Businesses</option>
            </select>
          </div>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                {states.length} {states.length === 1 ? 'state' : 'states'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">Pick a state to explore local businesses</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {REGIONS.map(r => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                    region === r
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {states.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <p className="text-sm">No states match your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {states.map(state => (
                <Link key={state.slug} href={`/states/${state.slug}`} className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={state.image} alt={state.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/15 to-transparent" />
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/95 backdrop-blur text-[10px] font-semibold text-slate-700">
                      {REGION_MAP[state.name] || 'USA'}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="font-display font-bold text-lg leading-tight">{state.name}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs text-white/80">{state.count} businesses</span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-300 group-hover:text-blue-200 transition">
                          Explore <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
