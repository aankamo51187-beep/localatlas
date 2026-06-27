import Header from '@/components/layout/Header'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="hero-bg min-h-screen grid place-items-center text-white text-center px-4">
        <div>
          <div className="font-display text-8xl font-extrabold tracking-tight">404</div>
          <h1 className="mt-3 font-display text-2xl font-bold">We couldn’t find that page</h1>
          <p className="mt-2 text-slate-300 max-w-md mx-auto">The link may be broken, or the page may have been removed. Let’s get you back home.</p>
          <Button asChild className="mt-6 h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
