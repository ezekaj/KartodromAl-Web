'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Play, 
  Phone, 
  MapPin, 
  Clock, 
  ChevronDown, 
  Zap,
  Users,
  Trophy,
  Timer,
  Star
} from 'lucide-react';

interface ProfessionalHeroProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Lideri në Karting që nga 2011',
    title: 'KARTODROM',
    subtitle: 'ALBANIA',
    tagline: 'Pista më e Madhe në Shqipëri',
    description: 'Përjetoni emocionin e vërtetë të garës me 12 karta SODI RT8 270cc në pistën profesionale 550m. Teknologji e avancuar, siguri maksimale dhe argëtim i garantuar.',
    price: '1000',
    currency: 'Lekë',
    priceDesc: '10 minuta adrenalina',
    cta1: 'REZERVO TANI',
    cta2: 'Shiko Videon',
    phone: 'Telefono Tani',
    location: 'Vaqarr, Tiranë',
    schedule: 'Hapur Çdo Ditë 09:00-22:00',
    stats: {
      experience: { value: '13+', label: 'Vite Përvojë' },
      customers: { value: '50K+', label: 'Klientë të Lumtur' },
      track: { value: '550m', label: 'Pistë Profesionale' },
      rating: { value: '4.9', label: 'Vlerësim Mesatar' }
    },
    features: [
      'Karta SODI RT8 270cc',
      'Sistem telemetrik',
      'Pista 550m profesionale',
      'Staff i trajnuar'
    ]
  },
  en: {
    badge: 'Leading Go-Karting Since 2011',
    title: 'KARTODROM',
    subtitle: 'ALBANIA',
    tagline: 'Albania\'s Largest Go-Kart Track',
    description: 'Experience real racing thrills with 12 SODI RT8 270cc karts on our 550m professional track. Advanced technology, maximum safety, and guaranteed fun.',
    price: '1000',
    currency: 'Lekë',
    priceDesc: '10 minutes of adrenaline',
    cta1: 'BOOK NOW',
    cta2: 'Watch Video',
    phone: 'Call Now',
    location: 'Vaqarr, Tirana',
    schedule: 'Open Daily 09:00-22:00',
    stats: {
      experience: { value: '13+', label: 'Years Experience' },
      customers: { value: '50K+', label: 'Happy Customers' },
      track: { value: '550m', label: 'Professional Track' },
      rating: { value: '4.9', label: 'Average Rating' }
    },
    features: [
      'SODI RT8 270cc Karts',
      'Telemetry System',
      '550m Professional Track',
      'Trained Staff'
    ]
  }
};

export function ProfessionalHero({ lang }: ProfessionalHeroProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        {/* Primary Background - Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        
        {/* Racing Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(57, 255, 20, 0.1) 35px, rgba(57, 255, 20, 0.1) 70px),
                repeating-linear-gradient(-45deg, transparent, transparent 35px, rgba(0, 229, 255, 0.05) 35px, rgba(0, 229, 255, 0.05) 70px)
              `
            }}
          />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-racing-lime/5 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-racing-cyan/5 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-racing-orange/3 rounded-full blur-3xl animate-pulse-slow animation-delay-2000 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* Track Lines Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-0 w-full h-px">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-racing-lime/20 to-transparent animate-race-line"></div>
          </div>
          <div className="absolute bottom-1/3 left-0 w-full h-px">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-racing-cyan/20 to-transparent animate-race-line animation-delay-1000"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Column - Main Content */}
              <div className="text-center lg:text-left">
                
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="inline-block mb-6"
                >
                  <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-racing-lime/10 to-racing-cyan/10 border border-racing-lime/20 rounded-full">
                    <Trophy className="w-5 h-5 text-racing-lime mr-2" />
                    <span className="text-racing-lime font-semibold text-sm tracking-wide">
                      {t.badge}
                    </span>
                  </div>
                </motion.div>

                {/* Title */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="mb-4"
                >
                  <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter">
                    <span className="text-white relative">
                      {t.title}
                      <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan opacity-20 blur-xl"></div>
                    </span>
                  </h1>
                  <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-racing-lime mt-2">
                    {t.subtitle}
                  </h2>
                </motion.div>

                {/* Tagline */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-xl md:text-2xl text-racing-cyan mb-6 font-medium"
                >
                  {t.tagline}
                </motion.p>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
                >
                  {t.description}
                </motion.p>

                {/* Features List */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="grid grid-cols-2 gap-4 mb-8 max-w-lg mx-auto lg:mx-0"
                >
                  {t.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-racing-lime rounded-full"></div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
                >
                  <Link href={`/${lang}/booking`}>
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(57, 255, 20, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative px-8 py-4 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold rounded-xl shadow-lg overflow-hidden"
                    >
                      <div className="relative z-10 flex items-center justify-center gap-2">
                        <Zap className="w-5 h-5" />
                        {t.cta1}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-racing-cyan to-racing-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.button>
                  </Link>
                  
                  <button className="group relative px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-300">
                    <div className="flex items-center justify-center gap-2">
                      <Play className="w-5 h-5" />
                      {t.cta2}
                    </div>
                  </button>
                </motion.div>

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-gray-400"
                >
                  <a href="tel:+355684032373" className="flex items-center gap-2 hover:text-racing-lime transition-colors">
                    <Phone className="w-4 h-4" />
                    +355 68 403 2373
                  </a>
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {t.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {t.schedule}
                  </span>
                </motion.div>
              </div>

              {/* Right Column - Stats & Pricing Card */}
              <div className="flex flex-col space-y-8">
                
                {/* Pricing Card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
                  <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center">
                    <div className="flex items-center justify-center mb-4">
                      <div className="text-5xl font-black text-racing-lime">{t.price}</div>
                      <div className="ml-2">
                        <div className="text-lg font-bold text-white">{t.currency}</div>
                        <div className="text-xs text-gray-400 -mt-1">per ride</div>
                      </div>
                    </div>
                    <p className="text-racing-cyan font-medium mb-6">{t.priceDesc}</p>
                    
                    {/* Quick Features */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Duration</span>
                        <span className="text-white font-medium">10 Minutes</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Kart Type</span>
                        <span className="text-white font-medium">SODI RT8</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Max Speed</span>
                        <span className="text-white font-medium">60+ km/h</span>
                      </div>
                    </div>
                    
                    <Link href={`/${lang}/booking`}>
                      <button className="w-full px-6 py-3 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold rounded-xl hover:scale-105 transition-all duration-300">
                        {t.cta1}
                      </button>
                    </Link>
                  </div>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="grid grid-cols-2 gap-4"
                >
                  {Object.entries(t.stats).map(([key, stat], index) => (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      className="group relative"
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                      <div className="relative bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-black/80 transition-all duration-300">
                        <div className="text-2xl font-black text-racing-lime mb-1">{stat.value}</div>
                        <div className="text-xs text-gray-400 font-medium">{stat.label}</div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/60 hover:text-racing-lime cursor-pointer transition-colors"
        >
          <span className="text-xs font-medium tracking-widest">SCROLL</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}