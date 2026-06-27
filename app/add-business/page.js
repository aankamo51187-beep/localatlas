'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Building2, Sparkles, Globe2, Users, Mail, Phone, MapPin, ArrowRight, BadgeCheck, CheckCircle2 } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CATEGORIES } from '@/data'

const BENEFITS = [
  { icon: Users,     title: 'Reach Millions',  desc: 'Get discovered by 12M+ monthly visitors looking for places like yours.' },
  { icon: BadgeCheck, title: 'Verified Badge',  desc: 'Earn a Verified badge to build trust and stand out in search results.' },
  { icon: Sparkles,  title: 'Premium Listing', desc: 'Showcase photos, hours, amenities and special offers.' },
  { icon: Globe2,    title: 'SEO Boost',       desc: 'Your listing is indexed and ranks across major search engines.' },
]

export default function AddBusinessPage() {
  const [submitted, setSubmitted] = useState(false)
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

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
              <Building2 className="h-3.5 w-3.5" /> For business owners
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Add your business to <span className="text-blue-400">LocalAtlas</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
              Free forever. List your business in minutes and reach millions of customers across the United States.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-12 lg:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BENEFITS.map(b => {
              const Icon = b.icon
              return (
                <div key={b.title} className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-soft transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-cardHover">
                  <span className="h-10 w-10 rounded-xl bg-blue-50 grid place-items-center mb-3 group-hover:bg-blue-600 transition-colors">
                    <Icon className="h-5 w-5 text-blue-600 group-hover:text-white transition-colors" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold text-slate-900 text-sm">{b.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{b.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="py-12 lg:py-16 bg-slate-50/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft p-6 md:p-10">
            <div className="mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">List your business</h2>
              <p className="text-sm text-slate-500 mt-1">It only takes a minute. We’ll verify your details within 24 hours.</p>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 p-5 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-semibold">Thanks! Your submission was received.</div>
                  <div className="text-sm mt-1">Our team will review your business and reach out within 24 hours.</div>
                  <Button asChild className="mt-4 h-10 rounded-lg bg-blue-600 hover:bg-blue-700 text-white">
                    <Link href="/">Back to home</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="biz-name" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Business name</label>
                  <Input id="biz-name" required placeholder="e.g. Blue Bottle Coffee" className="mt-1.5 h-11 rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500" />
                </div>
                <div>
                  <label htmlFor="biz-cat" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Category</label>
                  <select id="biz-cat" required defaultValue="" className="mt-1.5 h-11 px-3 w-full rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                    <option value="" disabled>Select a category…</option>
                    {CATEGORIES.filter(c => c.slug !== 'more').map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="biz-phone" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Phone</label>
                  <div className="relative mt-1.5">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
                    <Input id="biz-phone" required placeholder="(555) 555-5555" className="h-11 pl-10 rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="biz-addr" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Address</label>
                  <div className="relative mt-1.5">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
                    <Input id="biz-addr" required placeholder="Street, City, State, ZIP" className="h-11 pl-10 rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="biz-email" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Owner email</label>
                  <div className="relative mt-1.5">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
                    <Input id="biz-email" type="email" required placeholder="you@example.com" className="h-11 pl-10 rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="biz-desc" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Description</label>
                  <textarea id="biz-desc" rows={4} placeholder="Tell people what makes your business special…" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
                </div>

                <div className="sm:col-span-2 flex items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-500">By submitting, you agree to our <Link href="/terms" className="text-blue-600 hover:underline">Terms</Link> and <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>.</p>
                  <Button type="submit" className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md shadow-blue-600/30 motion-safe:hover:-translate-y-0.5 transition-transform">
                    Submit listing <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
