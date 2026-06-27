'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ChevronRight, ChevronLeft, ArrowRight, Clock, Star,
  UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, MoreHorizontal,
  Layers, BadgeCheck, Zap, HeartHandshake,
  Mail,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import UsaMap from '@/components/maps/UsaMap'
import Container from '@/components/ui/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import CardGrid from '@/components/ui/CardGrid'
import CategoryCard from '@/components/cards/CategoryCard'
import PlaceCard from '@/components/cards/PlaceCard'
import CityCard from '@/components/cards/CityCard'
import StateCard from '@/components/cards/StateCard'
import SearchBar from '@/components/search/SearchBar'
import {
  STATS, CATEGORIES, FEATURED_PLACES, POPULAR_CITIES,
  POPULAR_STATES, RECENTLY_ADDED, RECENTLY_VIEWED, TOP_RATED, WHY_FEATURES,
} from '@/data'

const ICON_MAP = {
  UtensilsCrossed, Hotel, HeartPulse, Trees, Fuel, Coffee, GraduationCap, ShoppingBag, Landmark, MoreHorizontal,
  Layers, BadgeCheck, Zap, Clock, HeartHandshake,
}

const POPULAR_SEARCHES = ['Coffee near me', 'Best brunch', 'Family hotels', 'Salons', 'Urgent care', 'EV charging']

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden hero-bg text-white pt-28 pb-14 lg:pt-32 lg:pb-16">
      {/* Soft ambient orbs */}
      <div className="absolute -top-40 -right-32 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[120px] pointer-events-none" aria-hidden="true" />

      <Container className="relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight text-balance"
            >
              Discover Places<br/>Across the <span className="text-blue-400">USA</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-5 text-base lg:text-lg text-slate-300/90 max-w-xl leading-relaxed"
            >
              Find restaurants, hotels, hospitals, parks and thousands of places near you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-8"
            >
              <SearchBar categories={CATEGORIES.filter(c => c.slug !== 'more')} />
            </motion.div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-widest text-slate-400 mr-1">Popular:</span>
              {POPULAR_SEARCHES.map(s => (
                <button
                  key={s}
                  className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-slate-200 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT — USA Map */}
          <div className="relative lg:col-span-5 flex items-center justify-center">
            <div className="w-full animate-float">
              <UsaMap />
            </div>
          </div>
        </div>

        {/* Stats Bar — centered, distinct colors */}
        <div className="mt-12 lg:mt-16">
          <div className="flex flex-wrap items-center justify-center gap-y-8 max-w-4xl mx-auto" role="list">
            {STATS.map((s, i) => {
              const colors = ['text-blue-400', 'text-cyan-300', 'text-emerald-400', 'text-amber-400']
              const shadows = ['shadow-blue-400/70', 'shadow-cyan-300/70', 'shadow-emerald-400/70', 'shadow-amber-400/70']
              const dots = ['bg-blue-400', 'bg-cyan-300', 'bg-emerald-400', 'bg-amber-400']
              return (
                <div
                  key={s.label}
                  role="listitem"
                  className={`flex-1 min-w-[140px] text-center px-6 lg:px-8 ${i !== 0 ? 'md:border-l md:border-white/10' : ''}`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${dots[i]} shadow-[0_0_10px] ${shadows[i]}`} aria-hidden="true" />
                    <div className={`font-display text-4xl lg:text-5xl font-extrabold tracking-tight ${colors[i]}`}>{s.value}</div>
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.22em] text-slate-400 font-medium">{s.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------------- BROWSE CATEGORIES ---------------- */
function CategoriesSection() {
  return (
    <section className="py-16 lg:py-20 bg-white" aria-labelledby="categories-heading">
      <Container>
        <div id="categories-heading">
          <SectionHeader
            eyebrow="Browse"
            title="Browse by Category"
            subtitle="Find exactly what you need from thousands of categories."
            action="View all categories"
            actionHref="/categories"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3">
          {CATEGORIES.map(cat => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              icon={ICON_MAP[cat.icon]}
              href={cat.slug === 'more' ? '/categories' : `/categories/${cat.slug}`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------- FEATURED PLACES ---------------- */
function FeaturedSection() {
  const ref = useRef(null)
  const scrollBy = (d) => ref.current?.scrollBy({ left: d, behavior: 'smooth' })
  return (
    <section className="py-12 lg:py-16 bg-white" aria-labelledby="featured-heading">
      <Container>
        <div id="featured-heading">
          <SectionHeader eyebrow="Editor’s picks" title="Featured Places" action="View all places" actionHref="/search">
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollBy(-340)}
                aria-label="Scroll featured places left"
                className="h-9 w-9 rounded-full border border-slate-200 bg-white grid place-items-center text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                onClick={() => scrollBy(340)}
                aria-label="Scroll featured places right"
                className="h-9 w-9 rounded-full border border-slate-200 bg-white grid place-items-center text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </SectionHeader>
        </div>
        <div
          ref={ref}
          tabIndex={0}
          aria-label="Featured places carousel"
          className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory scroll-smooth focus:outline-none"
        >
          {FEATURED_PLACES.slice(0, 6).map((p, i) => (
            <div key={p.id} className="snap-start shrink-0 w-[calc((100%-3*1rem)/4)] min-w-[260px]">
              <PlaceCard place={p} priority={i < 3} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------- POPULAR CITIES ---------------- */
function CitiesSection() {
  return (
    <section className="py-12 lg:py-16 bg-white" aria-labelledby="cities-heading">
      <Container>
        <div id="cities-heading">
          <SectionHeader eyebrow="Cities" title="Popular Cities" subtitle="Explore America’s most-loved metros." action="View all cities" actionHref="/cities" />
        </div>
        <CardGrid cols="lg:grid-cols-6">
          {POPULAR_CITIES.slice(0, 6).map(city => (
            <CityCard key={city.slug} city={city} />
          ))}
        </CardGrid>
      </Container>
    </section>
  )
}

/* ---------------- ACTIVITY ROW: Recently Added | Recently Viewed | Top Rated ---------------- */
function ActivityRow() {
  const blocks = [
    {
      title: 'Recently Added',
      action: '/recent',
      items: RECENTLY_ADDED.map(item => ({
        id: item.id, image: item.image, title: item.name,
        sub: `${item.category} · ${item.location}`,
        right: item.added,
        badge: 'New',
      })),
    },
    {
      title: 'Recently Viewed',
      action: '/recent-views',
      items: RECENTLY_VIEWED.map(item => ({
        id: item.id, image: item.image, title: item.name,
        sub: `${item.category} · ${item.location}`,
        right: item.viewed,
      })),
    },
    {
      title: 'Top Rated Places',
      action: '/search?sort=rating',
      items: TOP_RATED.map(item => ({
        id: item.id, image: item.image, title: item.name,
        sub: `${item.category} · ${item.location}`,
        rightNode: (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            {item.rating}
          </span>
        ),
      })),
    },
  ]

  return (
    <section className="py-12 lg:py-16 bg-white" aria-labelledby="activity-heading">
      <Container>
        <h2 id="activity-heading" className="sr-only">Recently Added, Recently Viewed and Top Rated Places</h2>
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {blocks.map(block => (
            <div key={block.title}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-900">{block.title}</h3>
                <Link href={block.action} className="group inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                  View all <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white shadow-soft divide-y divide-slate-100 overflow-hidden">
                {block.items.slice(0, 5).map(item => (
                  <Link
                    key={item.id}
                    href={`/places/${item.id}`}
                    className="flex items-center gap-3 p-3 hover:bg-slate-50 transition group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <div className="h-12 w-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-slate-900 truncate group-hover:text-blue-600 transition">{item.title}</div>
                      <div className="text-xs text-slate-500 truncate">{item.sub}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {item.right && <span className="text-xs text-slate-500 hidden sm:inline">{item.right}</span>}
                      {item.rightNode && <span className="hidden sm:inline">{item.rightNode}</span>}
                      {item.badge && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">{item.badge}</span>
                      )}
                      {!item.badge && !item.rightNode && <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition" />}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------- EXPLORE STATES ---------------- */
function StatesSection() {
  return (
    <section className="py-12 lg:py-16 bg-white" aria-labelledby="states-heading">
      <Container>
        <div id="states-heading">
          <SectionHeader eyebrow="States" title="Explore States" subtitle="From the Pacific coast to the Atlantic shore." action="View all states" actionHref="/states" />
        </div>
        <CardGrid cols="lg:grid-cols-6">
          {POPULAR_STATES.slice(0, 6).map(state => (
            <StateCard key={state.slug} state={state} />
          ))}
        </CardGrid>
      </Container>
    </section>
  )
}

/* ---------------- WHY LOCALATLAS ---------------- */
function WhySection() {
  return (
    <section className="py-16 lg:py-20 bg-slate-50/60" aria-labelledby="why-heading">
      <Container>
        <div className="text-center mb-10" id="why-heading">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-600 mb-2">Why LocalAtlas</div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-slate-900">
            Built for people who care <span className="text-blue-600">where they go</span>.
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            We obsess over the details so you can discover places worth your time, money and stories.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {WHY_FEATURES.map(f => {
            const Icon = ICON_MAP[f.icon]
            return (
              <div
                key={f.title}
                className="group flex items-start gap-3 bg-white rounded-2xl border border-slate-200 px-4 py-5 shadow-soft transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-cardHover"
              >
                <span className="h-10 w-10 shrink-0 rounded-xl bg-blue-50 grid place-items-center transition-colors group-hover:bg-blue-600">
                  <Icon className="h-5 w-5 text-blue-600 group-hover:text-white transition-colors" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div>
                  <div className="font-semibold text-sm text-slate-900">{f.title}</div>
                  <div className="text-xs text-slate-500 mt-1 leading-relaxed">{f.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

/* ---------------- NEWSLETTER ---------------- */
function NewsletterSection() {
  return (
    <section className="py-10 lg:py-14 bg-slate-50/60" aria-labelledby="newsletter-heading">
      <Container>
        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex items-center gap-4 flex-1">
            <span className="h-12 w-12 rounded-xl bg-blue-600 text-white grid place-items-center shadow-md shadow-blue-600/30" aria-hidden="true">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <h3 id="newsletter-heading" className="font-display font-bold text-lg text-slate-900">Stay in the loop</h3>
              <p className="text-sm text-slate-600 mt-0.5">Get updates on new places, features and local recommendations delivered to your inbox.</p>
            </div>
          </div>
          <form
            className="flex gap-2 w-full md:w-auto md:min-w-[420px]"
            onSubmit={e => e.preventDefault()}
            aria-label="Subscribe to newsletter"
          >
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <Input
              id="newsletter-email"
              type="email"
              required
              placeholder="Enter your email address"
              className="h-11 flex-1 bg-white rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500"
            />
            <Button
              type="submit"
              className="h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold shadow-md shadow-blue-600/30 motion-safe:hover:-translate-y-0.5 transition-transform"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </Container>
    </section>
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
