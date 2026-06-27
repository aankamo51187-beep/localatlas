'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Search, MapPin, Star, Heart, ArrowRight, Menu, X, Plus, User,
  UtensilsCrossed, Hotel, Hospital, ShoppingBag, GraduationCap, Trees, Fuel, Coffee,
  Shield, Sparkles, Zap, Users, ChevronRight, Mail, Twitter, Instagram, Facebook, Linkedin,
  TrendingUp, Award, Compass, Globe2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

/* ---------------- DATA ---------------- */

const CATEGORIES = [
  { name: 'Restaurants', icon: UtensilsCrossed, count: '128,420', tint: 'from-rose-500/10 to-orange-500/10', iconColor: 'text-rose-600' },
  { name: 'Hotels', icon: Hotel, count: '42,180', tint: 'from-blue-500/10 to-indigo-500/10', iconColor: 'text-blue-600' },
  { name: 'Hospitals', icon: Hospital, count: '18,940', tint: 'from-emerald-500/10 to-teal-500/10', iconColor: 'text-emerald-600' },
  { name: 'Shopping', icon: ShoppingBag, count: '96,310', tint: 'from-fuchsia-500/10 to-pink-500/10', iconColor: 'text-fuchsia-600' },
  { name: 'Schools', icon: GraduationCap, count: '64,720', tint: 'from-amber-500/10 to-yellow-500/10', iconColor: 'text-amber-600' },
  { name: 'Parks', icon: Trees, count: '23,560', tint: 'from-green-500/10 to-lime-500/10', iconColor: 'text-green-600' },
  { name: 'Gas', icon: Fuel, count: '54,210', tint: 'from-sky-500/10 to-cyan-500/10', iconColor: 'text-sky-600' },
  { name: 'Cafes', icon: Coffee, count: '37,890', tint: 'from-stone-500/10 to-amber-500/10', iconColor: 'text-stone-700' },
]

const FEATURED = [
  {
    id: 1,
    name: 'The Copper Lantern',
    category: 'Restaurant',
    location: 'Brooklyn, New York',
    rating: 4.9,
    reviews: 1284,
    open: true,
    image: 'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg',
    price: '$$$',
  },
  {
    id: 2,
    name: 'Marlow Boutique Hotel',
    category: 'Hotel',
    location: 'South Beach, Miami',
    rating: 4.8,
    reviews: 962,
    open: true,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
    price: '$$$$',
  },
  {
    id: 3,
    name: 'Brewhouse & Co.',
    category: 'Cafe',
    location: 'Capitol Hill, Seattle',
    rating: 4.7,
    reviews: 2104,
    open: true,
    image: 'https://images.pexels.com/photos/3952080/pexels-photo-3952080.jpeg',
    price: '$$',
  },
  {
    id: 4,
    name: 'Atlas Mercantile',
    category: 'Shopping',
    location: 'SoHo, New York',
    rating: 4.6,
    reviews: 538,
    open: false,
    image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735',
    price: '$$$',
  },
  {
    id: 5,
    name: 'Cedar Point Medical',
    category: 'Hospital',
    location: 'Downtown, Chicago',
    rating: 4.5,
    reviews: 412,
    open: true,
    image: 'https://images.pexels.com/photos/31499386/pexels-photo-31499386.jpeg',
    price: '—',
  },
  {
    id: 6,
    name: 'Sunset Ridge Park',
    category: 'Park',
    location: 'Griffith, Los Angeles',
    rating: 4.9,
    reviews: 3210,
    open: true,
    image: 'https://images.unsplash.com/photo-1568480289356-5a75d0fd47fc',
    price: 'Free',
  },
]

const CITIES = [
  { name: 'New York', state: 'NY', count: '92,430', image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d' },
  { name: 'Los Angeles', state: 'CA', count: '74,120', image: 'https://images.pexels.com/photos/35291216/pexels-photo-35291216.jpeg' },
  { name: 'Chicago', state: 'IL', count: '58,940', image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df' },
  { name: 'Miami', state: 'FL', count: '46,210', image: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64' },
  { name: 'San Francisco', state: 'CA', count: '52,610', image: 'https://images.pexels.com/photos/29536601/pexels-photo-29536601.jpeg' },
  { name: 'Seattle', state: 'WA', count: '38,780', image: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362' },
]

const FEATURES = [
  { icon: Shield, title: 'Verified Listings', desc: 'Every business on LocalAtlas is checked by our editorial team for accuracy and authenticity.' },
  { icon: Sparkles, title: 'Curated by Locals', desc: 'Discover the spots locals actually love — not just the loudest ones online.' },
  { icon: Zap, title: 'Real-time Updates', desc: 'See live hours, busy times, and instant updates so you never show up to a closed door.' },
  { icon: Users, title: 'Trusted Community', desc: 'Over 8 million honest reviews from real people across all 50 states.' },
]

const POPULAR_SEARCHES = ['Coffee near me', 'Best brunch', 'Family hotels', 'Dog parks', 'Urgent care', 'EV charging']
const NAV_ITEMS = ['Discover', 'Categories', 'Cities', 'For Business', 'Blog']

/* ---------------- COMPONENTS ---------------- */

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass border-b border-white/40 supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 grid place-items-center shadow-soft group-hover:scale-105 transition-transform">
                <Compass className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-slate-900">LocalAtlas</span>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map(item => (
                <a key={item} href="#" className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-lg hover:bg-blue-50/60 transition">
                  {item}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="Search places..." className="h-10 w-56 pl-9 rounded-full bg-slate-100/70 border-transparent focus-visible:ring-blue-500 focus-visible:bg-white" />
              </div>
              <Button variant="ghost" className="h-10 rounded-full text-slate-700 hover:bg-slate-100">
                <User className="h-4 w-4 mr-1.5" /> Log in
              </Button>
              <Button className="h-10 rounded-full bg-blue-600 hover:bg-blue-700 shadow-soft">
                <Plus className="h-4 w-4 mr-1.5" /> Add Business
              </Button>
            </div>

            <button onClick={() => setOpen(v => !v)} className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg hover:bg-slate-100">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {open && (
            <div className="lg:hidden pb-4 space-y-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input placeholder="Search places..." className="h-11 pl-9 rounded-full bg-slate-100" />
              </div>
              <div className="grid grid-cols-2 gap-1">
                {NAV_ITEMS.map(item => (
                  <a key={item} href="#" className="px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg">{item}</a>
                ))}
              </div>
              <div className="flex gap-2 pt-1">
                <Button variant="outline" className="flex-1 rounded-full"><User className="h-4 w-4 mr-1.5" />Log in</Button>
                <Button className="flex-1 rounded-full bg-blue-600 hover:bg-blue-700"><Plus className="h-4 w-4 mr-1.5" />Add Business</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden hero-gradient text-white">
      <div className="absolute inset-0 grid-mask pointer-events-none" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-blue-100 mb-6 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Trusted by 12M+ explorers nationwide
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-balance">
              Discover the best of <span className="bg-gradient-to-r from-blue-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">America</span>, one place at a time.
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-blue-100/80 max-w-2xl leading-relaxed">
              From hidden coffee shops in Brooklyn to family hotels in Aspen — LocalAtlas helps you find places worth your time across all 50 states.
            </p>

            <div className="mt-8 p-2 bg-white rounded-2xl shadow-2xl shadow-blue-900/40 flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input placeholder="What are you looking for?" className="h-12 pl-11 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-base" />
              </div>
              <div className="relative flex-1 sm:max-w-[200px] sm:border-l sm:border-slate-200">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input placeholder="City, state" className="h-12 pl-11 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-base" />
              </div>
              <Button className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-base font-semibold shadow-lg shadow-blue-600/30">
                <Search className="h-4 w-4 mr-2" /> Search
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-blue-200/60 mr-1">Popular:</span>
              {POPULAR_SEARCHES.map(s => (
                <button key={s} className="px-3 py-1.5 text-xs font-medium rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition text-blue-50">
                  {s}
                </button>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-xl">
              {[
                { value: '2.4M+', label: 'Businesses listed' },
                { value: '8.1M', label: 'Verified reviews' },
                { value: '50', label: 'States covered' },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-display text-2xl lg:text-3xl font-bold tracking-tight">{s.value}</div>
                  <div className="text-xs lg:text-sm text-blue-200/70 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* USA Map illustration */}
          <div className="lg:col-span-5 relative">
            <UsaMapIllustration />
          </div>
        </div>
      </div>

      {/* curve transition */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-transparent to-white/5" />
    </section>
  )
}

function UsaMapIllustration() {
  const pins = [
    { x: '18%', y: '40%', delay: '0s' },
    { x: '30%', y: '58%', delay: '0.8s' },
    { x: '48%', y: '35%', delay: '1.6s' },
    { x: '65%', y: '48%', delay: '2.4s' },
    { x: '78%', y: '32%', delay: '0.4s' },
    { x: '40%', y: '70%', delay: '1.2s' },
    { x: '72%', y: '65%', delay: '2.0s' },
  ]
  return (
    <div className="relative aspect-[5/4] w-full animate-float">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm overflow-hidden">
        <svg viewBox="0 0 500 320" className="absolute inset-0 w-full h-full p-6" fill="none">
          <defs>
            <linearGradient id="mapGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Simplified USA shape */}
          <path d="M50,140 C50,120 70,95 100,90 L130,80 L160,85 L190,75 L230,70 L270,60 L310,55 L350,50 L390,55 L420,65 L445,80 L455,110 L450,140 L445,170 L430,195 L410,215 L380,225 L350,230 L310,235 L280,245 L250,255 L220,260 L190,265 L160,260 L130,250 L100,235 L80,215 L65,190 L55,165 Z" fill="url(#mapGrad)" stroke="rgba(147,197,253,0.6)" strokeWidth="1.2" />
          {/* Florida */}
          <path d="M380,225 L400,255 L405,285 L395,295 L385,285 L380,255 Z" fill="url(#mapGrad)" stroke="rgba(147,197,253,0.6)" strokeWidth="1.2" />
          {/* Texas-ish */}
          <path d="M220,260 L210,290 L230,300 L250,290 L245,265 Z" fill="url(#mapGrad)" stroke="rgba(147,197,253,0.6)" strokeWidth="1.2" />
        </svg>

        {pins.map((p, i) => (
          <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: p.x, top: p.y }}>
            <div className="relative">
              <div className="absolute inset-0 h-3 w-3 rounded-full bg-blue-400 animate-ping" style={{ animationDelay: p.delay }} />
              <div className="relative h-3 w-3 rounded-full bg-blue-400 ring-4 ring-blue-400/30" />
            </div>
          </div>
        ))}

        {/* floating cards */}
        <div className="absolute top-6 left-6 px-3 py-2 rounded-xl glass-dark border border-white/10 text-xs text-white shadow-xl">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-300" />
            <span className="font-semibold">+24% this week</span>
          </div>
          <div className="text-[10px] text-blue-200/70 mt-0.5">New places added</div>
        </div>
        <div className="absolute bottom-6 right-6 px-3 py-2 rounded-xl glass-dark border border-white/10 text-xs text-white shadow-xl">
          <div className="flex items-center gap-2">
            <Award className="h-3.5 w-3.5 text-amber-300" />
            <span className="font-semibold">Top-rated picks</span>
          </div>
          <div className="text-[10px] text-blue-200/70 mt-0.5">Curated daily</div>
        </div>
      </div>
    </div>
  )
}

function Categories() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Browse Categories</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance">
              Find anything, anywhere.
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
            View all categories <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map(cat => {
            const Icon = cat.icon
            return (
              <a key={cat.name} href="#" className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 p-5 shadow-soft hover:shadow-cardHover hover:-translate-y-1 hover:border-blue-200 transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.tint} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative">
                  <div className={`h-11 w-11 rounded-xl bg-slate-50 grid place-items-center group-hover:bg-white group-hover:shadow-soft transition-all ${cat.iconColor}`}>
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <div className="mt-4 font-semibold text-slate-900 text-sm">{cat.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{cat.count} places</div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Featured() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-slate-50/50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Featured Places</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance">
              Handpicked spots loved by locals.
            </h2>
            <p className="mt-4 text-slate-600 text-lg">Our editors’ favorite places this week — from cozy cafes to weekend getaways.</p>
          </div>
          <Button variant="outline" className="rounded-full border-slate-200 hover:bg-slate-50 hover:border-blue-200">
            See all featured <ArrowRight className="h-4 w-4 ml-1.5" />
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED.map(place => <PlaceCard key={place.id} place={place} />)}
        </div>
      </div>
    </section>
  )
}

function PlaceCard({ place }) {
  const [fav, setFav] = useState(false)
  return (
    <article className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-soft hover:shadow-cardHover hover:-translate-y-1.5 transition-all duration-500">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={place.image} alt={place.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute top-4 left-4">
          {place.open ? (
            <Badge className="bg-emerald-500/95 hover:bg-emerald-500 text-white border-0 backdrop-blur shadow-md px-2.5 py-1 rounded-full text-[11px] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-white mr-1.5 animate-pulse" /> Open Now
            </Badge>
          ) : (
            <Badge className="bg-slate-900/80 hover:bg-slate-900/90 text-white border-0 backdrop-blur shadow-md px-2.5 py-1 rounded-full text-[11px] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 mr-1.5" /> Closed
            </Badge>
          )}
        </div>

        <button
          onClick={() => setFav(v => !v)}
          className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/95 backdrop-blur grid place-items-center shadow-md hover:scale-110 transition-transform"
          aria-label="Favorite"
        >
          <Heart className={`h-4 w-4 transition-colors ${fav ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
        </button>

        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <Badge className="bg-white/95 text-slate-800 hover:bg-white border-0 backdrop-blur shadow-md px-2.5 py-1 rounded-full text-[11px] font-semibold">{place.category}</Badge>
          <span className="text-xs font-semibold text-white bg-black/40 backdrop-blur px-2 py-1 rounded-full">{place.price}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display font-bold text-lg text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
            {place.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 bg-blue-50 px-2 py-1 rounded-lg">
            <Star className="h-3.5 w-3.5 fill-blue-600 text-blue-600" />
            <span className="text-sm font-bold text-slate-900">{place.rating}</span>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="h-3.5 w-3.5" />
          <span>{place.location}</span>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{place.reviews.toLocaleString()}</span> reviews
          </span>
          <a href="#" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 group/link">
            View details <ArrowRight className="h-3 w-3 group-hover/link:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </article>
  )
}

function Cities() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Popular Cities</div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance">
              Explore America’s most loved cities.
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
            All cities <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CITIES.map((city, i) => (
            <a key={city.name} href="#" className={`group relative overflow-hidden rounded-3xl shadow-soft hover:shadow-cardHover transition-all duration-500 ${i === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`}>
              <div className={`relative ${i === 0 ? 'aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'} overflow-hidden bg-slate-200`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={city.image} alt={city.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />

                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-blue-200/90 mb-1">{city.state}</div>
                      <h3 className={`font-display font-bold tracking-tight ${i === 0 ? 'text-4xl lg:text-5xl' : 'text-2xl'}`}>{city.name}</h3>
                      <div className="mt-2 text-sm text-white/80 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" /> {city.count} places
                      </div>
                    </div>
                    <div className="h-11 w-11 rounded-full bg-white/15 backdrop-blur border border-white/25 grid place-items-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:scale-110 transition-all">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Why LocalAtlas</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance">
            Built for people who care where they go.
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            We’re obsessed with helping you find places worth your time, your money, and your story.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="group relative bg-white rounded-2xl p-7 border border-slate-200/70 shadow-soft hover:shadow-cardHover hover:-translate-y-1 transition-all duration-500">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 grid place-items-center shadow-md shadow-blue-600/25 group-hover:scale-110 transition-transform">
                  <Icon className="h-5 w-5 text-white" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display font-bold text-lg text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                <div className="absolute top-5 right-5 text-[11px] font-mono text-slate-300 group-hover:text-blue-300 transition-colors">0{i + 1}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 px-8 py-14 lg:px-16 lg:py-20">
          <div className="absolute inset-0 grid-mask opacity-50" />
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blue-500/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-blue-100 mb-5">
                <Mail className="h-3.5 w-3.5" /> Weekly newsletter
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
                The best places, delivered weekly.
              </h2>
              <p className="mt-4 text-blue-100/80 text-lg leading-relaxed max-w-lg">
                Curated recommendations from the LocalAtlas editorial team. No spam, ever. Unsubscribe anytime.
              </p>
            </div>
            <div>
              <div className="p-2 bg-white rounded-2xl shadow-2xl shadow-blue-900/40 flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input placeholder="you@example.com" className="h-12 pl-11 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0" />
                </div>
                <Button className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold shadow-lg shadow-blue-600/30">
                  Subscribe
                </Button>
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-blue-200/70">
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> 240k+ subscribers</span>
                <span className="inline-flex items-center gap-1.5"><Globe2 className="h-3.5 w-3.5" /> All 50 states</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const cols = [
    { title: 'Discover', links: ['Restaurants', 'Hotels', 'Shopping', 'Cafes', 'Parks'] },
    { title: 'Cities', links: ['New York', 'Los Angeles', 'Chicago', 'Miami', 'Seattle'] },
    { title: 'Business', links: ['Add a business', 'Advertise', 'Pricing', 'API', 'Success stories'] },
    { title: 'Company', links: ['About', 'Careers', 'Press', 'Blog', 'Contact'] },
  ]
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 grid place-items-center shadow-lg shadow-blue-500/20">
                <Compass className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">LocalAtlas</span>
            </a>
            <p className="mt-5 text-sm text-slate-400 max-w-sm leading-relaxed">
              Your premium guide to local discovery across all 50 states. Built with care in California.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Twitter, Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-full bg-slate-900 border border-slate-800 grid place-items-center hover:bg-blue-600 hover:border-blue-600 transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {cols.map(col => (
              <div key={col.title}>
                <h4 className="font-display font-semibold text-white text-sm tracking-tight">{col.title}</h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} LocalAtlas, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-300 transition">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition">Terms</a>
            <a href="#" className="hover:text-slate-300 transition">Cookies</a>
            <a href="#" className="hover:text-slate-300 transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Categories />
      <Featured />
      <Cities />
      <WhyUs />
      <Newsletter />
      <Footer />
    </main>
  )
}

export default App
