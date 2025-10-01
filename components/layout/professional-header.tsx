'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Clock,
  Calendar,
  Trophy,
  ChevronDown,
  Zap
} from 'lucide-react';

interface ProfessionalHeaderProps {
  lang: string;
}

const translations = {
  sq: {
    nav: {
      home: 'Ballina',
      about: 'Rreth Nesh',
      track: 'Pista',
      gallery: 'Galeria',
      pricing: 'Çmimet',
      contact: 'Kontakt',
      book: 'Rezervo'
    },
    info: {
      phone: '+355 68 403 2373',
      location: 'Vaqarr, Tiranë',
      schedule: 'Hapur 09:00-22:00'
    },
    cta: 'REZERVO TANI'
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      track: 'Track',
      gallery: 'Gallery',
      pricing: 'Pricing',
      contact: 'Contact',
      book: 'Book'
    },
    info: {
      phone: '+355 68 403 2373',
      location: 'Vaqarr, Tirana',
      schedule: 'Open 09:00-22:00'
    },
    cta: 'BOOK NOW'
  }
};

export function ProfessionalHeader({ lang }: ProfessionalHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const t = translations[lang as keyof typeof translations] || translations.en;

  // Handle scroll effect
  useState(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  });

  const navItems = [
    { name: t.nav.home, href: `/${lang}` },
    { name: t.nav.about, href: `/${lang}/rreth-nesh` },
    { name: t.nav.track, href: `/${lang}#track` },
    { name: t.nav.gallery, href: `/${lang}/galeria` },
    { name: t.nav.pricing, href: `/${lang}/cmimet` },
    { name: t.nav.contact, href: `/${lang}/kontakt` },
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="hidden lg:block bg-black/90 backdrop-blur-sm border-b border-racing-lime/20">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4 text-racing-lime" />
                <span>{t.info.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <MapPin className="w-4 h-4 text-racing-lime" />
                <span>{t.info.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="w-4 h-4 text-racing-lime" />
                <span>{t.info.schedule}</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center gap-2 text-racing-lime font-medium">
                <Trophy className="w-4 h-4" />
                <span>Since 2011</span>
              </div>
              <div className="h-4 w-px bg-gray-600"></div>
              <a 
                href="tel:+355684032373"
                className="flex items-center gap-2 bg-racing-lime/10 hover:bg-racing-lime/20 text-racing-lime px-3 py-1 rounded-full transition-all duration-300"
              >
                <Phone className="w-3 h-3" />
                <span className="font-medium">Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/95 backdrop-blur-lg shadow-2xl shadow-racing-lime/5' 
            : 'bg-transparent'
        }`}
        style={{ 
          marginTop: typeof window !== 'undefined' && window.innerWidth >= 1024 ? '44px' : '0'
        }}
      >
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo Section */}
            <Link href={`/${lang}`} className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-racing-lime to-racing-cyan rounded-xl flex items-center justify-center shadow-lg shadow-racing-lime/25 group-hover:shadow-racing-lime/40 transition-all duration-300">
                  <Zap className="w-7 h-7 text-black" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-racing-lime to-racing-cyan rounded-xl blur opacity-25 group-hover:opacity-40 transition-all duration-300"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tight">KARTODROM</span>
                <span className="text-xs text-racing-lime font-medium -mt-1">ALBANIA</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href || 
                  (item.href.includes('#') && pathname === item.href.split('#')[0]);
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 group ${
                      isActive
                        ? 'text-racing-lime bg-racing-lime/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-racing-lime/10 rounded-lg border border-racing-lime/30"
                        initial={false}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Link href={`/${lang}/booking`} className="hidden lg:block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-6 py-3 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold rounded-lg shadow-lg shadow-racing-lime/25 hover:shadow-racing-lime/40 transition-all duration-300 overflow-hidden group"
                >
                  <div className="relative z-10 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {t.cta}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-racing-cyan to-racing-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors duration-200"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="py-4 space-y-2 border-t border-white/10">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? 'text-racing-lime bg-racing-lime/10 border-l-4 border-racing-lime'
                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                  
                  {/* Mobile CTA */}
                  <div className="pt-4 mt-4 border-t border-white/10">
                    <Link href={`/${lang}/booking`} onClick={() => setIsOpen(false)}>
                      <button className="w-full px-4 py-3 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold rounded-lg flex items-center justify-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {t.cta}
                      </button>
                    </Link>
                    
                    {/* Mobile Contact Info */}
                    <div className="mt-4 space-y-2 text-sm text-gray-400">
                      <a href="tel:+355684032373" className="flex items-center gap-2 hover:text-racing-lime">
                        <Phone className="w-4 h-4" />
                        {t.info.phone}
                      </a>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {t.info.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {t.info.schedule}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Spacer for fixed header */}
      <div className="h-20 lg:h-[108px]"></div>
    </>
  );
}