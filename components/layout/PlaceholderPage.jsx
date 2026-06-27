import Header from '@/components/layout/Header'

export default function PlaceholderPage({ title = 'Coming Soon', description }) {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="hero-bg pt-32 pb-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
          {description && <p className="mt-3 text-slate-300 max-w-2xl">{description}</p>}
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-slate-500">
          <p className="text-sm">This page is part of the LocalAtlas foundation and will be populated with real data when the backend is connected.</p>
        </div>
      </section>
    </main>
  )
}
