'use client';

import Link from 'next/link';
import { Phone, MapPin, Clock, Star, Users, Trophy, Timer, ChevronRight } from 'lucide-react';
import { SpeedLinesBackground, CheckeredFlagBackground, ParticleEffectsBackground } from '@/components/backgrounds/racing-backgrounds';

interface HeroFinalProps {
  lang: string;
}

const translations = {
  sq: {
    badge: '🏁 QË NGA 2011',
    title: 'KARTODROM',
    subtitle: 'ALBANIA',
    tagline: 'Pista më e madhe e kartingut në Shqipëri',
    track: '550m Pistë Profesionale',
    karts: '12 Karta SODI RT8 270cc',
    price: '1,000 Lekë',
    priceInfo: 'për 10 minuta',
    bookNow: 'REZERVO TANI',
    callNow: 'TELEFONO',
    location: 'Vaqarr, Tiranë',
    openHours: 'Hapur: 10:00 - 22:00',
    rating: '4.8',
    customers: '50,000+',
    experience: '13+ Vite'
  },
  en: {
    badge: '🏁 SINCE 2011',
    title: 'KARTODROM',
    subtitle: 'ALBANIA',
    tagline: 'The largest go-kart track in Albania',
    track: '550m Professional Track',
    karts: '12 SODI RT8 270cc Karts',
    price: '1,000 Lekë',
    priceInfo: 'for 10 minutes',
    bookNow: 'BOOK NOW',
    callNow: 'CALL NOW',
    location: 'Vaqarr, Tirana',
    openHours: 'Open: 10:00 AM - 10:00 PM',
    rating: '4.8',
    customers: '50,000+',
    experience: '13+ Years'
  }
};

export function HeroFinal({ lang }: HeroFinalProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background with multiple layers */}
      <div className="absolute inset-0 bg-black">
        {/* Animated racing backgrounds */}
        <SpeedLinesBackground />
        <CheckeredFlagBackground />
        <ParticleEffectsBackground />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-black/60 to-gray-900/80" />
        
        {/* Radial gradients for glow effects */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-racing-red opacity-10 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white opacity-10 blur-3xl rounded-full animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Top badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-racing-red/10 backdrop-blur-sm border border-racing-red/30 rounded-full">
                <div className="w-2 h-2 bg-racing-red rounded-full animate-pulse" />
                <span className="text-racing-red font-bold text-sm tracking-wider">{t.badge}</span>
                <div className="w-2 h-2 bg-racing-red rounded-full animate-pulse" />
              </div>
            </div>

            {/* Main title */}
            <div className="text-center mb-12">
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black mb-2">
                <span className="block text-white">{t.title}</span>
                <span className="block text-racing-red text-5xl md:text-6xl lg:text-7xl">{t.subtitle}</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mt-6">{t.tagline}</p>
            </div>

            {/* Features row */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10">
                <Trophy className="w-5 h-5 text-racing-red" />
                <span className="text-white font-medium">{t.track}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10">
                <Timer className="w-5 h-5 text-white" />
                <span className="text-white font-medium">{t.karts}</span>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
              <div className="text-center p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/10">
                <div className="text-4xl font-bold text-racing-red mb-2">{t.experience}</div>
                <div className="text-gray-400">Experience</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/10">
                <div className="text-4xl font-bold text-white mb-2">{t.customers}</div>
                <div className="text-gray-400">Happy Customers</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/10">
                <div className="flex justify-center items-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-white">{t.rating}</span>
                  <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                </div>
                <div className="text-gray-400">Rating</div>
              </div>
            </div>

            {/* Price card */}
            <div className="flex justify-center mb-12">
              <div className="bg-gradient-to-r from-racing-red to-white p-[2px] rounded-2xl">
                <div className="bg-black rounded-2xl px-8 py-6">
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-5xl font-black text-racing-red">{t.price}</span>
                    <div>
                      <span className="text-white text-xl">{t.priceInfo}</span>
                      <div className="text-gray-400 text-sm">Per person</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href={`/${lang}/booking`}>
                <button className="group relative px-10 py-5 bg-racing-red text-black font-black text-lg rounded-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-racing-red/50">
                  <span className="absolute inset-0 bg-gradient-to-r from-racing-red to-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative flex items-center justify-center gap-2">
                    {t.bookNow}
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </Link>
              <a href="tel:+355684032373">
                <button className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-bold text-lg rounded-xl border-2 border-white/20 hover:bg-white/20 hover:border-racing-red/50 transition-all">
                  <span className="flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" />
                    {t.callNow}: +355 68 403 2373
                  </span>
                </button>
              </a>
            </div>

            {/* Bottom info */}
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-racing-red" />
                {t.location}
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-4 h-4 text-white" />
                {t.openHours}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-racing-red/20 rounded-full animate-spin-slow" />
      <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-white/20 rounded-full animate-spin-slow" />
    </section>
  );
}