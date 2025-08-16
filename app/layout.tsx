import type { Metadata } from 'next'
import { Orbitron } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kartodrom Albania - Premier Go-Karting Experience',
  description: 'Experience the thrill of racing at Albania\'s premier go-karting facility in Tirana',
  keywords: 'karting, go-kart, racing, tirana, albania, kartodrom',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}