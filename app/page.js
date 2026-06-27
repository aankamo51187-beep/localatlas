'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Search, MapPin, Star, ChevronRight, ChevronLeft, ArrowRight, ChevronDown,
  UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, Scissors, MoreHorizontal,
  Layers, BadgeCheck, Zap, Clock, HeartHandshake,
  Mail, Twitter, Instagram, Facebook, Linkedin, Building2, Globe2, Flame
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Header from '@/components/layout/Header'
import Logo from '@/components/common/Logo'
import UsaMap from '@/components/maps/UsaMap'
import PlaceCard from '@/components/cards/PlaceCard'
import { AdInFeed } from '@/components/common/Ads'
import {
  STATS, CATEGORIES, FEATURED_PLACES, POPULAR_CITIES,
  POPULAR_STATES, RECENTLY_ADDED, RECENTLY_VIEWED, TOP_RATED, WHY_FEATURES, FOOTER_COLS
} from '@/data'

const ICON_MAP = {
  UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, Scissors, MoreHorizontal,
  Layers, BadgeCheck, Zap, Clock, HeartHandshake,
}

const POPULAR_SEARCHES = ['Coffee near me', 'Best brunch', 'Family hotels', 'Salons', 'Urgent care', 'EV charging']

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg text-white pt-24 pb-10 lg:pt-28 lg:pb-12">
      {/* Soft ambient orbs only, no grid */}
      <div className="absolute -top-40 -right-32 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight text-balance"
            >
              Discover Places<br/>Across the <span className="text-blue-400">USA</span>
            </motion.h1>
            <p className="mt-4 text-base text-slate-300/90 max-w-xl leading-relaxed">
              Find restaurants, hotels, hospitals, parks and thousands of places near you.
            </p>

            {/* Search bar with 4 fields */}
            <div className="mt-6 p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 flex flex-col md:flex-row gap-2 w-full">
              <div className="relative flex-[1.5]">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="What are you looking for?" className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm" />
              </div>
              <div className="relative flex-1 md:border-l md:border-slate-200">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="City, State or Zip Code" className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm" />
              </div>
              <div className="relative md:flex-1 md:max-w-[190px] md:border-l md:border-slate-200">
                <select className="h-11 pl-3.5 pr-9 w-full appearance-none border-0 bg-transparent text-slate-900 text-sm focus:outline-none cursor-pointer">
                  <option>All Categories</option>
                  {CATEGORIES.filter(c => c.slug !== 'more').map(c => (
                    <option key={c.slug}>{c.name}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
              <Button asChild className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold text-sm shadow-md shadow-blue-600/40">
                <Link href="/search"><Search className="h-4 w-4 mr-1.5" /> Search</Link>
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-widest text-slate-400 mr-1">Popular:</span>
              {POPULAR_SEARCHES.map(s => (
                <button key={s} className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-slate-200 transition">{s}</button>
              ))}
            </div>
          </div>

          {/* RIGHT — USA Map */}
          <div className="relative lg:col-span-5 h-[320px] sm:h-[380px] lg:h-[420px] animate-float">
            <UsaMap />
          </div>
        </div>

        {/* Stats Bar — centered, colored values */}
        <div className="mt-10 lg:mt-12">
          <div className="flex flex-wrap items-center justify-center gap-y-8 max-w-4xl mx-auto">
            {STATS.map((s, i) => {
              const colors = [
                'text-blue-400',
                'text-cyan-300',
                'text-emerald-400',
                'text-amber-400',
              ]
              const dot = [
                'bg-blue-400',
                'bg-cyan-300',
                'bg-emerald-400',
                'bg-amber-400',
              ]
              return (
                <div
                  key={s.label}
                  className={`flex-1 min-w-[140px] text-center px-6 lg:px-8 ${i !== 0 ? 'md:border-l md:border-white/10' : ''}`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${dot[i]} shadow-[0_0_10px] ${i === 0 ? 'shadow-blue-400/70' : i === 1 ? 'shadow-cyan-300/70' : i === 2 ? 'shadow-emerald-400/70' : 'shadow-amber-400/70'}`} />
                    <div className={`font-display text-4xl lg:text-5xl font-extrabold tracking-tight ${colors[i]}`}>
                      {s.value}
                    </div>
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-400 font-medium">
                    {s.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- SECTION HEADER ---------------- */
function SectionHeader({ title, subtitle, action, actionHref = '#', children }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6 flex-wrap">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-tight text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {children}
        {action && (
          <Link href={actionHref} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap">
            {action} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  )
}

/* ---------------- BROWSE CATEGORIES (single row of 10) ---------------- */
function CategoriesSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Browse by Category"
          subtitle="Find exactly what you need from thousands of categories."
          action="View all categories"
          actionHref="/categories"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3">
          {CATEGORIES.map(cat => {
            const Icon = ICON_MAP[cat.icon]
            const isMore = cat.slug === 'more'
            return (
              <Link
                key={cat.slug}
                href={isMore ? '/categories' : `/categories/${cat.slug}`}
                className="group relative flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200 px-2 py-5 shadow-soft hover:shadow-cardHover hover:-translate-y-1 hover:border-blue-200 transition-all duration-300"
              >
                <span className="h-11 w-11 rounded-xl grid place-items-center mb-3 transition-transform group-hover:scale-110" style={{ background: `${cat.color}14` }}>
                  <Icon className="h-5 w-5" style={{ color: cat.color }} strokeWidth={2} />
                </span>
                <div className="font-semibold text-[13px] text-slate-900 leading-tight">{cat.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{cat.count}</div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- FEATURED PLACES (6 with carousel nav) ---------------- */
function FeaturedSection() {
  const ref = useRef(null)
  const scrollBy = (delta) => {
    ref.current?.scrollBy({ left: delta, behavior: 'smooth' })
  }
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Featured Places" action="View all places" actionHref="/search">
          <div className="flex items-center gap-2">
            <button onClick={() => scrollBy(-340)} aria-label="Previous" className="h-9 w-9 rounded-full border border-slate-200 bg-white grid place-items-center text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scrollBy(340)} aria-label="Next" className="h-9 w-9 rounded-full border border-slate-200 bg-white grid place-items-center text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </SectionHeader>
        <div ref={ref} className="flex gap-5 overflow-x-auto pb-2 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 scrollbar-hide snap-x snap-mandatory scroll-smooth">
          {FEATURED_PLACES.slice(0, 6).map(p => (
            <div key={p.id} className="snap-start shrink-0 w-[260px] sm:w-[300px]">
              <PlaceCard place={p} />
            </div>
          ))}
        </div>
        <AdInFeed className="mt-8" />
      </div>
    </section>
  )
}

/* ---------------- POPULAR CITIES (6 blocks full width) ---------------- */
function CitiesSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Popular Cities" action="View all cities" actionHref="/cities" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {POPULAR_CITIES.slice(0, 6).map(city => (
            <Link key={city.slug} href={`/cities/${city.slug}`} className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={city.image} alt={city.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                  <div className="font-display font-bold text-base leading-tight">{city.name}</div>
                  <div className="text-[11px] text-white/75 mt-0.5">{city.state} · {city.count} places</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- POPULAR STATES (6 blocks full width) ---------------- */
function StatesSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Popular States" action="View all states" actionHref="/states" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {POPULAR_STATES.slice(0, 6).map(state => (
            <Link key={state.slug} href={`/states/${state.slug}`} className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={state.image} alt={state.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/15 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                  <div className="font-display font-bold text-base leading-tight">{state.name}</div>
                  <div className="text-[11px] text-white/75 mt-0.5">{state.count} businesses</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 3-COLUMN ACTIVITY: Recently Added | Recently Viewed | Top Rated ---------------- */
function ActivityRow() {
  const blocks = [
    {
      title: 'Recently Added',
      action: '/recent',
      items: RECENTLY_ADDED.map(item => ({
        id: item.id,
        image: item.image,
        title: item.name,
        sub: `${item.category} · ${item.location}`,
        right: item.added,
        badge: { label: 'New', tone: 'emerald' },
      })),
    },
    {
      title: 'Recently Viewed',
      action: '/recent-views',
      items: RECENTLY_VIEWED.map(item => ({
        id: item.id,
        image: item.image,
        title: item.name,
        sub: `${item.category} · ${item.location}`,
        right: item.viewed,
      })),
    },
    {
      title: 'Top Rated Places',
      action: '/search?sort=rating',
      items: TOP_RATED.map(item => ({
        id: item.id,
        image: item.image,
        title: item.name,
        sub: `${item.category} · ${item.location}`,
        right: (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {item.rating}
          </span>
        ),
      })),
    },
  ]
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-6 lg:gap-8">
        {blocks.map(block => (
          <div key={block.title}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-900">{block.title}</h3>
              <Link href={block.action} className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white shadow-soft divide-y divide-slate-100">
              {block.items.slice(0, 5).map(item => (
                <Link key={item.id} href={`/places/${item.id}`} className="flex items-center gap-3 p-3 hover:bg-slate-50 transition group">
                  <div className="h-12 w-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-slate-900 truncate group-hover:text-blue-600 transition">{item.title}</div>
                    <div className="text-xs text-slate-500 truncate">{item.sub}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {typeof item.right === 'string' ? (
                      <span className="text-xs text-slate-500 hidden sm:inline">{item.right}</span>
                    ) : (
                      <span className="hidden sm:inline">{item.right}</span>
                    )}
                    {item.badge && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">{item.badge.label}</span>
                    )}
                    {!item.badge && <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition" />}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- WHY ---------------- */
function WhySection() {
  return (
    <section className="py-14 lg:py-20 bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-slate-900">
            Why Choose <span className="text-blue-600">LocalAtlas</span>?
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {WHY_FEATURES.map(f => {
            const Icon = ICON_MAP[f.icon]
            return (
              <div key={f.title} className="group flex items-start gap-3 bg-white rounded-2xl border border-slate-200 px-4 py-5 shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
                <span className="h-10 w-10 shrink-0 rounded-xl bg-blue-50 grid place-items-center group-hover:bg-blue-600 transition">
                  <Icon className="h-5 w-5 text-blue-600 group-hover:text-white transition" strokeWidth={2.2} />
                </span>
                <div>
                  <div className="font-semibold text-sm text-slate-900">{f.title}</div>
                  <div className="text-xs text-slate-500 mt-1 leading-relaxed">{f.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- NEWSLETTER ---------------- */
function NewsletterSection() {
  return (
    <section className="py-10 lg:py-14 bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex items-center gap-4 flex-1">
            <span className="h-12 w-12 rounded-xl bg-blue-600 text-white grid place-items-center shadow-md shadow-blue-600/30">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900">Stay in the loop</h3>
              <p className="text-sm text-slate-600 mt-0.5">Get updates on new places, features and local recommendations delivered to your inbox.</p>
            </div>
          </div>
          <form className="flex gap-2 w-full md:w-auto md:min-w-[420px]" onSubmit={e => e.preventDefault()}>
            <Input type="email" placeholder="Enter your email address" className="h-11 flex-1 bg-white rounded-xl" />
            <Button className="h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold shadow-md shadow-blue-600/30">Subscribe</Button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FOOTER ---------------- */
function Footer() {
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

/* ---------------- ROOT ---------------- */
export default function App() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <CategoriesSection />
      <FeaturedSection />
      <CitiesSection />
      <StatesSection />
      <ActivityRow />
      <WhySection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
