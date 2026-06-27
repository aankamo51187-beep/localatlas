'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, Calendar, ArrowRight, BookOpen } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'
import { BLOG_POSTS, CATEGORIES } from '@/data'

const FILTERS = ['All', 'Restaurants', 'Cafes', 'Hotels', 'Parks', 'Shopping', 'Gas Stations']

export default function BlogPage() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('latest')

  const posts = useMemo(() => {
    let list = BLOG_POSTS.filter(p =>
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(q.toLowerCase())
    )
    if (cat !== 'All') list = list.filter(p => p.category === cat)
    if (sort === 'title') list = [...list].sort((a, b) => a.title.localeCompare(b.title))
    return list
  }, [q, cat, sort])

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
              <BookOpen className="h-3.5 w-3.5" /> Stories & guides
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              The LocalAtlas <span className="text-blue-400">Blog</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
              City guides, food stories, road-trip ideas and the best places to discover across America — fresh weekly.
            </p>
          </div>

          <div className="mt-8 max-w-2xl mx-auto p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search stories..." className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm" />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)} className="h-11 px-3 rounded-xl bg-slate-100 text-slate-800 text-sm border-0 focus:outline-none cursor-pointer">
              <option value="latest">Latest</option>
              <option value="title">A → Z</option>
            </select>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">{posts.length} {posts.length === 1 ? 'story' : 'stories'}</h2>
              <p className="text-sm text-slate-500 mt-1">Hand-picked by the LocalAtlas editorial team</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setCat(f)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
                    cat === f
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >{f}</button>
              ))}
            </div>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-20 text-slate-500 text-sm">No stories match your filters.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-cardHover focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.image} alt={post.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" aria-hidden="true" />
                    <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-md bg-white/95 text-slate-800 border border-white/60 text-[11px] font-semibold shadow-sm">{post.category}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-lg text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">{post.title}</h3>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">{post.author}</span>
                        <span className="mx-1.5">·</span>
                        <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{post.date}</span>
                        <span className="mx-1.5">·</span>
                        <span>{post.readTime} read</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-blue-600 group-hover:translate-x-0.5 transition-transform" />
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
