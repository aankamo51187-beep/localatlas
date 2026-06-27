'use client'

import Link from 'next/link'
import { Search, MapPin, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function SearchBar({ categories = [], className = '' }) {
  return (
    <form
      role="search"
      aria-label="Search businesses"
      onSubmit={(e) => e.preventDefault()}
      className={`group p-2 bg-white rounded-2xl shadow-2xl shadow-blue-950/40 ring-1 ring-slate-200/60 focus-within:ring-2 focus-within:ring-blue-500 motion-safe:transition-all motion-safe:duration-300 flex flex-col md:flex-row gap-2 w-full ${className}`}
    >
      <label className="sr-only" htmlFor="search-query">What are you looking for?</label>
      <div className="relative flex-[1.5] group/field">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within/field:text-blue-600 transition-colors" aria-hidden="true" />
        <Input
          id="search-query"
          placeholder="Search business name..."
          className="h-12 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm"
        />
      </div>

      <label className="sr-only" htmlFor="search-location">Location</label>
      <div className="relative flex-1 md:border-l md:border-slate-200 group/field">
        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within/field:text-blue-600 transition-colors" aria-hidden="true" />
        <Input
          id="search-location"
          placeholder="City, State or Zip Code"
          className="h-12 pl-10 border-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-0 text-sm"
        />
      </div>

      <label className="sr-only" htmlFor="search-category">Category</label>
      <div className="relative md:flex-1 md:max-w-[200px] md:border-l md:border-slate-200">
        <select
          id="search-category"
          className="h-12 pl-3.5 pr-9 w-full appearance-none border-0 bg-transparent text-slate-900 text-sm focus:outline-none focus-visible:ring-0 cursor-pointer"
        >
          <option>All Categories</option>
          {categories.map(c => <option key={c.slug || c.name}>{c.name}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
      </div>

      <Button
        asChild
        className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 font-semibold text-sm shadow-md shadow-blue-600/40 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-blue-300"
      >
        <Link href="/search" aria-label="Search">
          <Search className="h-4 w-4 mr-1.5" aria-hidden="true" /> Search
        </Link>
      </Button>
    </form>
  )
}
