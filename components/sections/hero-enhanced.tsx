'use client';

import Link from 'next/link';
import { Phone, MapPin, Clock, Star, Users, Trophy, Timer, ChevronRight, Play, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroEnhancedProps {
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

export function HeroEnhanced({ lang }: HeroEnhancedProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background with multiple layers */}
      <div className="absolute inset-0">
        {/* Background image with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%2339FF14\" fill-opacity=\"0.1\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"4\"/%3E%3Ccircle cx=\"30\" cy=\"0\" r=\"4\"/%3E%3Ccircle cx=\"30\" cy=\"60\" r=\"4\"/%3E%3Ccircle cx=\"0\" cy=\"30\" r=\"4\"/%3E%3Ccircle cx=\"60\" cy=\"30\" r=\"4\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)'
          }}
        />
        
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-gray-900/60 to-black/80" />
        
        {/* Racing track pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 40px,
                #39FF14 40px,
                #39FF14 42px,
                transparent 42px,
                transparent 80px,
                #00E5FF 80px,
                #00E5FF 82px
              )
            `
          }}
        />
        
        {/* Animated glow orbs */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-[#39FF14]/20 to-transparent rounded-full blur-2xl"
        />
        <motion.div 
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.05, 0.15]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-radial from-[#00E5FF]/20 to-transparent rounded-full blur-2xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Top badge with enhanced animation */}
            <motion.div 
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center mb-8"
            >
              <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#39FF14]/20 via-[#39FF14]/10 to-[#00E5FF]/20 backdrop-blur-lg border border-[#39FF14]/40 rounded-full shadow-lg shadow-[#39FF14]/25">
                <motion.div 
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-[#39FF14] rounded-full"
                />
                <span className="text-[#39FF14] font-black text-sm tracking-wider uppercase">{t.badge}</span>
                <motion.div 
                  animate={{ scale: [1.5, 1, 1.5], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="w-3 h-3 bg-[#00E5FF] rounded-full"
                />
              </div>
            </motion.div>

            {/* Main title with enhanced animations */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-center mb-16"
            >
              <h1 className="relative">
                <motion.span 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="block text-7xl md:text-8xl lg:text-9xl font-black text-white mb-4 tracking-tight"
                  style={{
                    textShadow: '0 0 30px rgba(255, 255, 255, 0.3), 0 0 60px rgba(57, 255, 20, 0.2)'
                  }}
                >
                  {t.title}
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="block text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-[#39FF14] via-[#00E5FF] to-[#39FF14] bg-clip-text text-transparent animate-gradient"
                  style={{ backgroundSize: '200% auto' }}
                >
                  {t.subtitle}
                </motion.span>
                {/* Decorative elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-10 -right-10 w-20 h-20 border-2 border-[#39FF14]/30 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-10 -left-10 w-16 h-16 border-2 border-[#00E5FF]/30 rounded-full"
                />
              </h1>
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="text-xl md:text-2xl text-gray-300 mt-8 max-w-3xl mx-auto leading-relaxed"
              >
                {t.tagline}
              </motion.p>
            </motion.div>

            {/* Enhanced features row with visual cards */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-wrap justify-center gap-6 mb-16"
            >
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-[#39FF14]/10 to-transparent backdrop-blur-sm rounded-xl border border-[#39FF14]/30 shadow-lg shadow-[#39FF14]/10"
              >
                <div className="p-2 bg-[#39FF14]/20 rounded-lg">
                  <Trophy className="w-6 h-6 text-[#39FF14]" />
                </div>
                <span className="text-white font-semibold text-lg">{t.track}</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-[#00E5FF]/10 to-transparent backdrop-blur-sm rounded-xl border border-[#00E5FF]/30 shadow-lg shadow-[#00E5FF]/10"
              >
                <div className="p-2 bg-[#00E5FF]/20 rounded-lg">
                  <Zap className="w-6 h-6 text-[#00E5FF]" />
                </div>
                <span className="text-white font-semibold text-lg">{t.karts}</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-white/10 to-transparent backdrop-blur-sm rounded-xl border border-white/20 shadow-lg"
              >
                <div className="p-2 bg-gradient-to-r from-[#39FF14]/20 to-[#00E5FF]/20 rounded-lg">
                  <Play className="w-6 h-6 text-white" />
                </div>
                <span className="text-white font-semibold text-lg">Professional Racing</span>
              </motion.div>
            </motion.div>

            {/* Enhanced stats grid with animations and visual depth */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16"
            >
              <motion.div 
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group relative text-center p-8 bg-gradient-to-br from-[#39FF14]/20 via-white/5 to-transparent backdrop-blur-lg rounded-3xl border border-[#39FF14]/30 shadow-2xl shadow-[#39FF14]/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#39FF14]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-5xl font-black text-[#39FF14] mb-4 relative z-10"
                >
                  {t.experience}
                </motion.div>
                <div className="text-gray-300 font-medium text-lg relative z-10">Experience</div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-[#39FF14]/10 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-[#39FF14]" />
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05, rotateY: -5 }}
                className="group relative text-center p-8 bg-gradient-to-br from-[#00E5FF]/20 via-white/5 to-transparent backdrop-blur-lg rounded-3xl border border-[#00E5FF]/30 shadow-2xl shadow-[#00E5FF]/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.div 
                  animate={{ scale: [1.1, 1, 1.1] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="text-5xl font-black text-[#00E5FF] mb-4 relative z-10"
                >
                  {t.customers}
                </motion.div>
                <div className="text-gray-300 font-medium text-lg relative z-10">Happy Customers</div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-[#00E5FF]/10 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#00E5FF]" />
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group relative text-center p-8 bg-gradient-to-br from-yellow-500/20 via-white/5 to-transparent backdrop-blur-lg rounded-3xl border border-yellow-500/30 shadow-2xl shadow-yellow-500/20 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-center items-center gap-2 mb-4">
                  <motion.span 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    className="text-5xl font-black text-white relative z-10"
                  >
                    {t.rating}
                  </motion.span>
                  <motion.div
                    animate={{ rotate: [0, 10, 0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Star className="w-10 h-10 text-yellow-500 fill-yellow-500" />
                  </motion.div>
                </div>
                <div className="text-gray-300 font-medium text-lg relative z-10">Rating</div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-500" />
                </div>
              </motion.div>
            </motion.div>

            {/* Enhanced price card with visual depth */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="flex justify-center mb-16"
            >
              <motion.div 
                whileHover={{ scale: 1.05, rotateX: 5 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-[#39FF14] via-[#00E5FF] to-[#39FF14] rounded-3xl blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient" style={{ backgroundSize: '400% 400%' }} />
                <div className="relative bg-black/90 backdrop-blur-sm rounded-3xl px-12 py-8 border border-white/10">
                  <div className="flex items-center justify-center gap-6">
                    <div className="text-center">
                      <motion.span 
                        animate={{ 
                          color: ['#39FF14', '#00E5FF', '#39FF14'],
                          textShadow: [
                            '0 0 20px rgba(57, 255, 20, 0.5)',
                            '0 0 20px rgba(0, 229, 255, 0.5)',
                            '0 0 20px rgba(57, 255, 20, 0.5)'
                          ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="text-6xl font-black block mb-2"
                      >
                        {t.price}
                      </motion.span>
                    </div>
                    <div className="text-center border-l border-white/20 pl-6">
                      <span className="text-white text-2xl font-semibold block mb-1">{t.priceInfo}</span>
                      <div className="text-gray-400 text-base">Per person</div>
                      <div className="text-[#39FF14] text-sm font-medium mt-1">Premium Experience</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Enhanced CTA buttons with advanced animations */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
            >
              <Link href={`/${lang}/booking`}>
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 0 40px rgba(57, 255, 20, 0.6)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-12 py-6 bg-gradient-to-r from-[#39FF14] to-[#00E5FF] text-black font-black text-xl rounded-2xl overflow-hidden transition-all shadow-2xl shadow-[#39FF14]/30"
                >
                  <motion.span 
                    className="absolute inset-0 bg-gradient-to-r from-[#00E5FF] to-[#39FF14]" 
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative flex items-center justify-center gap-3">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 border-2 border-black border-t-transparent rounded-full"
                    />
                    {t.bookNow}
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ChevronRight className="w-6 h-6" />
                    </motion.div>
                  </span>
                </motion.button>
              </Link>
              
              <a href="tel:+355684032373">
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    borderColor: 'rgba(57, 255, 20, 0.8)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-6 bg-white/10 backdrop-blur-lg text-white font-bold text-xl rounded-2xl border-2 border-white/30 transition-all shadow-xl"
                >
                  <span className="flex items-center justify-center gap-3">
                    <motion.div
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Phone className="w-6 h-6 text-[#39FF14]" />
                    </motion.div>
                    <span>
                      <div className="text-lg font-black">{t.callNow}</div>
                      <div className="text-sm text-[#39FF14]">+355 68 403 2373</div>
                    </span>
                  </span>
                </motion.button>
              </a>
            </motion.div>

            {/* Enhanced bottom info with animations */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 2 }}
              className="flex flex-wrap justify-center gap-12 text-base"
            >
              <motion.div 
                whileHover={{ scale: 1.1, y: -2 }}
                className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    color: ['#39FF14', '#00E5FF', '#39FF14']
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <MapPin className="w-5 h-5" />
                </motion.div>
                <span className="text-white font-medium">{t.location}</span>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.1, y: -2 }}
                className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10"
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 360]
                  }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <Clock className="w-5 h-5 text-[#00E5FF]" />
                </motion.div>
                <span className="text-white font-medium">{t.openHours}</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Enhanced decorative elements */}
      <motion.div 
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-10 w-24 h-24 border-2 border-[#39FF14]/30 rounded-full"
      >
        <div className="absolute inset-4 border-2 border-[#39FF14]/50 rounded-full" />
      </motion.div>
      
      <motion.div 
        animate={{ rotate: -360, scale: [1.2, 1, 1.2] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-10 w-32 h-32 border-2 border-[#00E5FF]/30 rounded-full"
      >
        <div className="absolute inset-6 border-2 border-[#00E5FF]/50 rounded-full" />
        <div className="absolute inset-12 border-2 border-[#00E5FF]/70 rounded-full" />
      </motion.div>
      
      {/* Additional floating elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/3 left-20 w-4 h-4 bg-[#39FF14] rounded-full blur-sm"
      />
      
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/3 right-20 w-6 h-6 bg-[#00E5FF] rounded-full blur-sm"
      />
    </section>
  );
}