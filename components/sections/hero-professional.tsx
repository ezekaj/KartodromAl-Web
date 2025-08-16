'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Phone, Star, Users, Trophy, Timer, ChevronRight, Play } from 'lucide-react';
import { useState } from 'react';

interface HeroProfessionalProps {
  lang: string;
}

const translations = {
  sq: {
    badge: '🏁 Që nga 2011 • 50,000+ Klientë të Kënaqur',
    title: 'PËRVOJA ULTIMATE',
    subtitle: 'E KARTINGUT',
    highlight: 'NË SHQIPËRI',
    description: 'Pista profesionale 550m me ndriçim LED • 12 Karta SODI RT8 270cc',
    watchVideo: 'Shiko Videon',
    bookNow: 'REZERVO TANI',
    callUs: 'NA TELEFONO',
    instantBooking: 'Rezervim i Menjëhershëm',
    features: [
      { icon: Trophy, label: 'Pista më e Madhe', value: '550m' },
      { icon: Users, label: 'Kapaciteti', value: '12 Pilotë' },
      { icon: Timer, label: 'Sesioni', value: '10 Min' },
      { icon: Star, label: 'Vlerësimi', value: '4.8/5' }
    ],
    price: {
      label: 'Vetëm',
      amount: '1,000',
      currency: 'Lekë',
      per: '/person'
    }
  },
  en: {
    badge: '🏁 Since 2011 • 50,000+ Happy Customers',
    title: 'THE ULTIMATE',
    subtitle: 'KARTING',
    highlight: 'EXPERIENCE',
    description: '550m professional track with LED lighting • 12 SODI RT8 270cc Karts',
    watchVideo: 'Watch Video',
    bookNow: 'BOOK NOW',
    callUs: 'CALL US',
    instantBooking: 'Instant Booking',
    features: [
      { icon: Trophy, label: 'Largest Track', value: '550m' },
      { icon: Users, label: 'Capacity', value: '12 Drivers' },
      { icon: Timer, label: 'Session', value: '10 Min' },
      { icon: Star, label: 'Rating', value: '4.8/5' }
    ],
    price: {
      label: 'Only',
      amount: '1,000',
      currency: 'Lekë',
      per: '/person'
    }
  }
};

export function HeroProfessional({ lang }: HeroProfessionalProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/kart-track-hero.jpg')`,
            backgroundColor: '#0a0a0a'
          }}
        />
        {/* Multiple gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-br from-racing-lime/10 via-transparent to-racing-cyan/10" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-racing-lime/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-racing-cyan/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Racing grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(57, 255, 20, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(57, 255, 20, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-racing-lime/30 rounded-full mb-6"
              >
                <div className="w-2 h-2 bg-racing-lime rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">{t.badge}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl lg:text-7xl font-black mb-4"
              >
                <span className="text-white">{t.title}</span>
                <br />
                <span className="text-white">{t.subtitle}</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-racing-lime to-racing-cyan">
                  {t.highlight}
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-lg mb-8"
              >
                {t.description}
              </motion.p>

              {/* Features Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 gap-4 mb-8"
              >
                {t.features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={index}
                      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
                    >
                      <Icon className="w-5 h-5 text-racing-lime mb-2" />
                      <div className="text-white font-bold text-lg">{feature.value}</div>
                      <div className="text-gray-400 text-sm">{feature.label}</div>
                    </div>
                  );
                })}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Link href={`/${lang}/booking`}>
                  <button className="group relative px-8 py-4 bg-racing-lime text-black font-black rounded-xl overflow-hidden shadow-xl shadow-racing-lime/25 hover:shadow-2xl hover:shadow-racing-lime/40 transition-all">
                    <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="relative flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      {t.bookNow}
                    </span>
                  </button>
                </Link>
                <a href="tel:+355684032373">
                  <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all">
                    <span className="flex items-center gap-2">
                      <Phone className="w-5 h-5" />
                      {t.callUs}
                    </span>
                  </button>
                </a>
              </motion.div>
            </motion.div>

            {/* Right Column - Visual Elements */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Price Card */}
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">{t.price.label}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-racing-lime">{t.price.amount}</span>
                      <span className="text-white/60">{t.price.currency}</span>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">{t.price.per}</p>
                  </div>
                  <div className="w-20 h-20 bg-racing-lime/20 rounded-full flex items-center justify-center">
                    <Trophy className="w-10 h-10 text-racing-lime" />
                  </div>
                </div>

                {/* Quick booking form preview */}
                <div className="space-y-3 mb-6">
                  <div className="bg-black/30 rounded-lg p-3 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Date</p>
                    <p className="text-white font-medium">Today Available</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Time Slots</p>
                    <p className="text-white font-medium">10:00 - 22:00</p>
                  </div>
                </div>

                <Link href={`/${lang}/booking`} className="block">
                  <button className="w-full py-4 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-black rounded-xl hover:shadow-lg transition-all">
                    <span className="flex items-center justify-center gap-2">
                      {t.instantBooking}
                      <ChevronRight className="w-5 h-5" />
                    </span>
                  </button>
                </Link>
              </div>

              {/* Video Preview Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-10 -left-10 bg-black/80 backdrop-blur-lg rounded-2xl p-4 border border-white/10 shadow-xl"
              >
                <button
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="flex items-center gap-3 text-white hover:text-racing-lime transition-colors"
                >
                  <div className="w-12 h-12 bg-racing-lime/20 rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-racing-lime ml-1" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold">{t.watchVideo}</p>
                    <p className="text-xs text-gray-400">2:30</p>
                  </div>
                </button>
              </motion.div>

              {/* Stats badges */}
              <div className="absolute -top-5 -right-5 bg-racing-lime text-black px-4 py-2 rounded-full font-bold shadow-lg">
                13+ Years
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}