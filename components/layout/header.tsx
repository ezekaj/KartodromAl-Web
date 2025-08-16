'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Menu, X } from 'lucide-react';

interface HeaderProps {
  lang: string;
}

export function Header({ lang }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: lang === 'sq' ? 'Ballina' : 'Home', href: `/${lang}` },
    { name: lang === 'sq' ? 'Rreth Nesh' : 'About', href: `/${lang}#about` },
    { name: lang === 'sq' ? 'Çmimet' : 'Pricing', href: `/${lang}#pricing` },
    { name: lang === 'sq' ? 'Galeria' : 'Gallery', href: `/${lang}#gallery` },
    { name: lang === 'sq' ? 'Regjistrimi' : 'Registration', href: `/${lang}/registration` },
    { name: lang === 'sq' ? 'Kontakt' : 'Contact', href: `/${lang}/kontakt` },
  ];

  return (
    <header className="fixed top-0 w-full bg-black/90 backdrop-blur-sm border-b border-racing-red/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-racing-red rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">K</span>
            </div>
            <div className="text-white">
              <div className="font-bold text-lg">KARTODROM</div>
              <div className="text-xs text-racing-red">ALBANIA</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-racing-red transition-colors duration-200 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+355684032373"
              className="flex items-center space-x-2 text-racing-red hover:text-racing-crimson transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">+355 68 403 2373</span>
            </a>
            <Link
              href={`/${lang}/booking`}
              className="bg-racing-red hover:bg-racing-crimson text-white font-bold py-2 px-6 rounded-lg transition-colors duration-200"
            >
              {lang === 'sq' ? 'REZERVO' : 'BOOK NOW'}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-racing-red transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-800">
                <a
                  href="tel:+355684032373"
                  className="flex items-center space-x-2 text-racing-red mb-4"
                >
                  <Phone className="w-4 h-4" />
                  <span>+355 68 403 2373</span>
                </a>
                <Link
                  href={`/${lang}/booking`}
                  className="block bg-racing-red hover:bg-racing-crimson text-white font-bold py-3 px-6 rounded-lg text-center transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {lang === 'sq' ? 'REZERVO TANI' : 'BOOK NOW'}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}