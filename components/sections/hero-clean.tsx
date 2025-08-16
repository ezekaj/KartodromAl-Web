'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Phone, MapPin, Clock, ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Që nga 2011',
    title: 'KARTODROM ALBANIA',
    subtitle: 'Pista Profesionale e Kartingut 550m',
    description: 'Përjetoni emocionin e vërtetë të garës me 12 karta SODI RT8 270cc',
    price: '1000 Lekë',
    priceDesc: '10 minuta',
    cta: 'REZERVO TANI',
    call: 'Telefono',
    location: 'Vaqarr, Tiranë',
    open: 'Hapur Çdo Ditë',
    stats: {
      years: '13+ Vite',
      customers: '50,000+ Klientë',
      track: '550m Pistë',
      rating: '4.8★ Vlerësim'
    }
  },
  en: {
    badge: 'Since 2011',
    title: 'KARTODROM ALBANIA',
    subtitle: '550m Professional Go-Kart Track',
    description: 'Experience real racing thrills with 12 SODI RT8 270cc karts',
    price: '1000 Lekë',
    priceDesc: '10 minutes',
    cta: 'BOOK NOW',
    call: 'Call Now',
    location: 'Vaqarr, Tirana',
    open: 'Open Daily',
    stats: {
      years: '13+ Years',
      customers: '50,000+ Customers',
      track: '550m Track',
      rating: '4.8★ Rating'
    }
  }
};

export function HeroClean({ lang }: HeroSectionProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)`,
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block mb-6"
            >
              <span className="inline-flex items-center px-4 py-2 bg-racing-lime/10 border border-racing-lime/30 rounded-full text-racing-lime text-sm font-medium">
                {t.badge}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
            >
              <span className="text-white">{t.title}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-racing-lime mb-4"
            >
              {t.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto"
            >
              {t.description}
            </motion.p>

            {/* Price Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 mb-8"
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-4xl font-bold text-racing-lime">{t.price}</span>
                <span className="text-gray-300">/ {t.priceDesc}</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link href={`/${lang}/booking`}>
                <button className="px-8 py-4 bg-racing-lime text-black font-bold rounded-lg hover:bg-racing-lime/90 transition-all transform hover:scale-105">
                  {t.cta}
                </button>
              </Link>
              <a href="tel:+355684032373">
                <button className="px-8 py-4 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  {t.call}: +355 68 403 2373
                </button>
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            >
              {Object.values(t.stats).map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur rounded-lg p-4 border border-white/10">
                  <div className="text-racing-lime font-bold text-lg">{stat}</div>
                </div>
              ))}
            </motion.div>

            {/* Info Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap justify-center gap-6 text-sm text-gray-400"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-racing-lime" />
                {t.location}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-racing-lime" />
                {t.open}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-white/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}