import type { Metadata, Viewport } from 'next'
import { Inter, Orbitron } from 'next/font/google'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { StructuredData } from '@/components/seo/structured-data'
import { SmoothScroll } from '@/components/utils/smooth-scroll'
import '../globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const locales = ['en', 'sq']

type Props = {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export const viewport: Viewport = {
  themeColor: '#DC2626',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  
  const metadata: Record<string, Metadata> = {
    sq: {
      title: 'Kartodrom Albania - Eksperienca Premium e Kartingut në Tiranë',
      description: 'Përjetoni emocionin e garave në qendrën premium të kartingut në Tiranë. Pista 550m, karte SODI RT8, siguri maksimale.',
      keywords: 'karting, go-kart, gara, tiranë, shqipëri, kartodrom, sodi rt8, argëtim, sport',
      openGraph: {
        title: 'Kartodrom Albania - Kartingu Premium në Tiranë',
        description: 'Pista profesionale 550m, 12 karte SODI RT8, ndriçim LED për gara natën',
        images: ['/images/track-aerial.jpg'],
        locale: 'sq_AL',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Kartodrom Albania',
        description: 'Eksperienca premium e kartingut në Tiranë',
        images: ['/images/track-aerial.jpg'],
      },
    },
    en: {
      title: 'Kartodrom Albania - Premier Go-Karting Experience in Tirana',
      description: 'Experience the thrill of racing at Tirana\'s premier go-karting facility. 550m track, SODI RT8 karts, maximum safety.',
      keywords: 'karting, go-kart, racing, tirana, albania, kartodrom, sodi rt8, entertainment, sport',
      openGraph: {
        title: 'Kartodrom Albania - Premium Karting in Tirana',
        description: 'Professional 550m track, 12 SODI RT8 karts, LED lighting for night racing',
        images: ['/images/track-aerial.jpg'],
        locale: 'en_US',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Kartodrom Albania',
        description: 'Premium go-karting experience in Tirana',
        images: ['/images/track-aerial.jpg'],
      },
    },
  }
  
  return {
    ...metadata[lang] || metadata.en,
    metadataBase: new URL('https://kartodrom.al'),
    alternates: {
      canonical: `/${lang}`,
      languages: {
        'sq': '/sq',
        'en': '/en',
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: '/favicon.ico',
      apple: '/icons/apple-touch-icon.png',
    },
    manifest: '/manifest.json',
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params
  
  if (!locales.includes(lang)) {
    notFound()
  }

  return (
    <html lang={lang} suppressHydrationWarning className={`${inter.variable} ${orbitron.variable}`}>
      <body className="font-sans antialiased bg-gray-900 text-white min-h-screen">
        <StructuredData />
        <SmoothScroll />
        <Header lang={lang} />
        <main className="flex-1">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
