import './globals.css'
import { Providers } from './providers'

export const metadata = {
  metadataBase: new URL('https://localatlas.com'),
  title: {
    default: 'LocalAtlas — Discover Places Across America',
    template: '%s · LocalAtlas',
  },
  description: 'Discover 20M+ restaurants, hotels, hospitals, parks and local businesses across all 50 states. Powered by OpenStreetMap.',
  keywords: ['local business', 'directory', 'USA', 'restaurants', 'hotels', 'OpenStreetMap', 'places'],
  openGraph: {
    type: 'website',
    siteName: 'LocalAtlas',
    title: 'LocalAtlas — Discover Places Across America',
    description: 'Discover 20M+ places across the United States.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LocalAtlas',
    description: 'Discover Places Across America',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
