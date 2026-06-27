'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, MapPin, ArrowRight, ArrowUpDown } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'
import { POPULAR_CITIES } from '@/data'

const REGIONS = ['All Regions', 'Northeast', 'Midwest', 'South', 'West']
const REGION_MAP = {
  'New York': 'Northeast', 'Massachusetts': 'Northeast', 'Pennsylvania': 'Northeast',
  'Illinois': 'Midwest',
  'Florida': 'South', 'Texas': 'South', 'Georgia': 'South',
  'California': 'West', 'Washington': 'West', 'Colorado': 'West', 'Nevada': 'West', 'Arizona': 'West',
}

export default function CitiesPage() {
  const [q, setQ] = useState('')
  const [region, setRegion] = useState('All Regions')
  const [sort, setSort] = useState('popular')

  const cities = useMemo(() => {
    let list = POPULAR_CITIES.filter(c =>
      c.name.toLowerCase().includes(q.toLowerCase()) || c.state.toLowerCase().includes(q.toLowerCase())
    )
    if (region !== 'All Regions') {
      list = list.filter(c => REGION_MAP[c.state] === region)
    }
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'count') list = [...list].sort((a, b) => parseInt(b.count.replace(/,/g, '')) - parseInt(a.count.replace(/,/g, '')))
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
              <MapPin className="h-3.5 w-3.5" /> Explore by city
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Explore <span className="text-blue-400">Cities</span> Across the USA
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
              Browse {POPULAR_CITIES.length}+ major cities. Discover great places — from hidden cafes to neighborhood parks — in every metro you love.
            </p>
          </div>

          <div className="mt-8 max-w-2xl mx-auto p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search by city or state..."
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
              <option value="count">Most Places</option>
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
                {cities.length} {cities.length === 1 ? 'city' : 'cities'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">Pick a city to explore local businesses</p>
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

          {cities.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <p className="text-sm">No cities match your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {cities.map(city => (
                <Link key={city.slug} href={`/cities/${city.slug}`} className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={city.image} alt={city.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/15 to-transparent" />
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/95 backdrop-blur text-[10px] font-semibold text-slate-700">
                      {REGION_MAP[city.state] || 'USA'}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="font-display font-bold text-lg leading-tight">{city.name}</div>
                      <div className="text-xs text-white/75 mt-0.5">{city.state}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs text-white/80">{city.count} places</span>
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
