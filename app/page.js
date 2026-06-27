'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Search, MapPin, Star, ChevronRight, ArrowRight,
  UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, MoreHorizontal,
  Layers, BadgeCheck, Zap, Clock, HeartHandshake,
  Mail, Twitter, Instagram, Facebook, Linkedin, Building2, Globe2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Header from '@/components/layout/Header'
import Logo from '@/components/common/Logo'
import UsaMap from '@/components/maps/UsaMap'
import PlaceCard from '@/components/cards/PlaceCard'
import { AdBanner, AdInFeed } from '@/components/common/Ads'
import {
  STATS, QUICK_CATEGORIES, CATEGORIES, FEATURED_PLACES, POPULAR_CITIES,
  POPULAR_STATES, RECENTLY_ADDED, RECENTLY_VIEWED, WHY_FEATURES, FOOTER_COLS
} from '@/data'

const ICON_MAP = {
  UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, MoreHorizontal,
  Layers, BadgeCheck, Zap, Clock, HeartHandshake,
}

const POPULAR_SEARCHES = ['Coffee near me', 'Best brunch', 'Family hotels', 'Urgent care', 'EV charging']

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg text-white pt-24 pb-12 lg:pt-28 lg:pb-16">
      {/* subtle grid */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)', backgroundSize: '44px 44px' }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-medium text-emerald-300"
            >
              <MapPin className="h-3.5 w-3.5" /> Powered by OpenStreetMap
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-balance"
            >
              Discover Places<br/>Across the <span className="text-blue-400">USA</span>
            </motion.h1>
            <p className="mt-5 text-base lg:text-lg text-slate-300/90 max-w-xl leading-relaxed">
              Find restaurants, hotels, hospitals, parks and thousands of local businesses across all 50 states.
            </p>

            {/* Search */}
            <div className="mt-7 p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="What are you looking for?" className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm" />
              </div>
              <div className="relative flex-1 sm:max-w-[230px] sm:border-l sm:border-slate-200">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="City, State or Zip Code" className="h-11 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm" />
              </div>
              <Button asChild className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold text-sm shadow-md shadow-blue-600/40">
                <Link href="/search"><Search className="h-4 w-4 mr-1.5" /> Search</Link>
              </Button>
            </div>

            {/* Quick categories */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              {QUICK_CATEGORIES.map(c => {
                const Icon = ICON_MAP[c.icon]
                return (
                  <Link key={c.name} href={`/categories/${c.name.toLowerCase().replace(/ /g,'-')}`} className="group flex flex-col items-center gap-1.5">
                    <span className="h-11 w-11 rounded-full grid place-items-center bg-white/5 border border-white/10 group-hover:scale-110 group-hover:border-white/30 transition">
                      <Icon className="h-5 w-5" style={{ color: c.color }} strokeWidth={2.2} />
                    </span>
                    <span className="text-[11px] text-slate-300 group-hover:text-white transition">{c.name}</span>
                  </Link>
                )
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-widest text-slate-400 mr-1">Popular:</span>
              {POPULAR_SEARCHES.map(s => (
                <button key={s} className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-slate-200 transition">{s}</button>
              ))}
            </div>
          </div>

          {/* RIGHT — USA Map */}
          <div className="relative h-[360px] sm:h-[440px] lg:h-[520px] animate-float">
            <UsaMap />
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-10 lg:mt-14 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm divide-x divide-white/10 grid grid-cols-2 md:grid-cols-4 overflow-hidden">
          {STATS.map((s, i) => {
            const tones = {
              blue: 'bg-blue-600 text-white',
              sky: 'bg-blue-500 text-white',
              emerald: 'bg-emerald-500 text-white',
              amber: 'bg-amber-500 text-white',
            }
            const ICONS = [MapPin, Building2, Building2, Layers]
            const Icon = ICONS[i]
            return (
              <div key={s.label} className="flex items-center gap-4 px-5 py-5 lg:px-7 lg:py-6">
                <span className={`h-10 w-10 rounded-full grid place-items-center ${tones[s.color]} shadow-md`}>
                  <Icon className="h-4.5 w-4.5 h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <div className="font-display text-2xl lg:text-3xl font-bold tracking-tight text-white">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- SECTION HEADER ---------------- */
function SectionHeader({ title, subtitle, action, actionHref = '#' }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6 flex-wrap">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action && (
        <Link href={actionHref} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
          {action} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  )
}

/* ---------------- BROWSE CATEGORIES ---------------- */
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
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => {
            const Icon = ICON_MAP[cat.icon]
            const isMore = cat.slug === 'more'
            return (
              <Link
                key={cat.slug}
                href={isMore ? '/categories' : `/categories/${cat.slug}`}
                className="group relative flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200 px-4 py-6 shadow-soft hover:shadow-cardHover hover:-translate-y-1 hover:border-blue-200 transition-all duration-300"
              >
                <span className="h-12 w-12 rounded-xl grid place-items-center mb-3 transition-transform group-hover:scale-110" style={{ background: `${cat.color}14` }}>
                  <Icon className="h-6 w-6" style={{ color: cat.color }} strokeWidth={2} />
                </span>
                <div className="font-semibold text-sm text-slate-900">{cat.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{cat.count}</div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- FEATURED PLACES ---------------- */
function FeaturedSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Featured Places" action="View all places" actionHref="/search" />
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
          <div className="flex gap-5 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-4 scrollbar-hide snap-x snap-mandatory">
            {FEATURED_PLACES.map(p => (
              <div key={p.id} className="snap-start shrink-0 w-[260px] sm:w-[280px]">
                <PlaceCard place={p} />
              </div>
            ))}
          </div>
        </div>
        <AdInFeed className="mt-6" />
      </div>
    </section>
  )
}

/* ---------------- CITIES + RECENTLY ADDED ---------------- */
function CitiesAndRecentSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
        {/* Popular Cities */}
        <div className="lg:col-span-7">
          <SectionHeader title="Popular Cities" action="View all cities" actionHref="/cities" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {POPULAR_CITIES.slice(0, 6).map(city => (
              <Link key={city.slug} href={`/cities/${city.slug}`} className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
                <div className="relative aspect-[5/6] overflow-hidden bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={city.image} alt={city.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <div className="font-display font-bold text-base leading-tight">{city.name}</div>
                    <div className="text-[11px] text-white/70 mt-0.5">{city.state} · {city.count} places</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recently Added */}
        <div className="lg:col-span-5">
          <SectionHeader title="Recently Added" action="View all" actionHref="/recent" />
          <div className="rounded-2xl border border-slate-200 bg-white shadow-soft divide-y divide-slate-100">
            {RECENTLY_ADDED.map(item => (
              <Link key={item.id} href={`/places/${item.id}`} className="flex items-center gap-3 p-3 hover:bg-slate-50 transition group">
                <div className="h-12 w-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-slate-900 truncate group-hover:text-blue-600 transition">{item.name}</div>
                  <div className="text-xs text-slate-500 truncate">{item.category} · {item.location}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-500 hidden sm:inline">{item.added}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">New</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- STATES + RECENTLY VIEWED ---------------- */
function StatesAndViewedSection() {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <SectionHeader title="Popular States" action="View all states" actionHref="/states" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {POPULAR_STATES.slice(0, 6).map(state => (
              <Link key={state.slug} href={`/states/${state.slug}`} className="group relative rounded-2xl overflow-hidden shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300">
                <div className="relative aspect-[5/6] overflow-hidden bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={state.image} alt={state.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <div className="font-display font-bold text-base leading-tight">{state.name}</div>
                    <div className="text-[11px] text-white/70 mt-0.5">{state.count} businesses</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <SectionHeader title="Recently Viewed" action="View all" actionHref="/recent-views" />
          <div className="rounded-2xl border border-slate-200 bg-white shadow-soft divide-y divide-slate-100">
            {RECENTLY_VIEWED.map(item => (
              <Link key={item.id} href={`/places/${item.id}`} className="flex items-center gap-3 p-3 hover:bg-slate-50 transition group">
                <div className="h-12 w-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-slate-900 truncate group-hover:text-blue-600 transition">{item.name}</div>
                  <div className="text-xs text-slate-500 truncate">{item.category} · {item.location}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-500 hidden sm:inline">{item.viewed}</span>
                  <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition" />
                </div>
              </Link>
            ))}
          </div>
        </div>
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
      <CitiesAndRecentSection />
      <StatesAndViewedSection />
      <WhySection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
