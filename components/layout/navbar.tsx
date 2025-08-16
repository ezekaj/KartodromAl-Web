'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Calendar, MapPin, Clock, ChevronRight } from 'lucide-react';

interface NavbarProps {
  lang: string;
}

const translations = {
  sq: {
    home: 'Ballina',
    about: 'Rreth Nesh',
    track: 'Pista',
    services: 'Shërbimet',
    pricing: 'Çmimet',
    gallery: 'Galeria',
    contact: 'Kontakt',
    book: 'REZERVO',
    phone: '+355 68 403 2373',
    open: 'Hapur: 10:00 - 22:00'
  },
  en: {
    home: 'Home',
    about: 'About',
    track: 'Track',
    services: 'Services',
    pricing: 'Pricing',
    gallery: 'Gallery',
    contact: 'Contact',
    book: 'BOOK NOW',
    phone: '+355 68 403 2373',
    open: 'Open: 10:00 AM - 10:00 PM'
  }
};

export function Navbar({ lang }: NavbarProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.home, href: `/${lang}` },
    { label: t.about, href: `/${lang}#about` },
    { label: t.track, href: `/${lang}#track` },
    { label: t.services, href: `/${lang}#services` },
    { label: t.pricing, href: `/${lang}#pricing` },
    { label: t.gallery, href: `/${lang}#gallery` },
    { label: t.contact, href: `/${lang}#contact` },
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="hidden lg:block bg-racing-lime text-black py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm font-medium">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {t.open}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Vaqarr, Tiranë
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a href={`tel:${t.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Phone className="w-4 h-4" />
                {t.phone}
              </a>
              <Link href={`/${lang}/booking`} className="flex items-center gap-1 hover:opacity-80 transition-opacity">
                {t.book}
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-lg shadow-lg shadow-black/50 py-3' 
          : 'bg-gradient-to-b from-black/80 to-transparent py-4'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href={`/${lang}`} className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-racing-lime rounded-lg flex items-center justify-center">
                  <span className="text-black font-black text-xl">KA</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-racing-cyan rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">KARTODROM</h1>
                <p className="text-racing-lime text-xs">ALBANIA</p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-white/90 hover:text-racing-lime transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href={`tel:${t.phone.replace(/\s/g, '')}`}
                className="text-white/90 hover:text-racing-lime transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
              <Link href={`/${lang}/booking`}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 bg-racing-lime text-black font-bold rounded-lg hover:bg-racing-lime/90 transition-all shadow-lg shadow-racing-lime/25"
                >
                  {t.book}
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-black/95 backdrop-blur-lg border-t border-white/10"
            >
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-white/90 hover:text-racing-lime transition-colors font-medium py-2"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                    <a 
                      href={`tel:${t.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 text-racing-lime font-medium"
                    >
                      <Phone className="w-5 h-5" />
                      {t.phone}
                    </a>
                    <Link href={`/${lang}/booking`}>
                      <button className="w-full px-6 py-3 bg-racing-lime text-black font-bold rounded-lg">
                        {t.book}
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}