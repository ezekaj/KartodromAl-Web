import Link from 'next/link';
import { ChevronDown, Phone, Clock, MapPin } from 'lucide-react';

interface HeroSectionProps {
  lang: string;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const isAlbanian = lang === 'sq';

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900er via-gray-900 to-gray-900 flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-racing-lime/5 via-transparent to-racing-cyan/5"></div>
      
      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-racing-lime/10 border border-racing-lime/20 mb-6">
              <span className="text-racing-lime font-medium text-sm">
                {isAlbanian ? 'Që nga 2011' : 'Since 2011'} • 4.8⭐ • 50,000+ {isAlbanian ? 'klientë' : 'customers'}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              <span className="block">KARTODROM</span>
              <span className="block text-racing-lime">ALBANIA</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl">
              {isAlbanian 
                ? "Pista më profesionale në Shqipëri. 550m pistë e jashtme me 12 kart SODI RT8 270cc."
                : "Albania's most professional karting track. 550m outdoor track with 12 SODI RT8 270cc karts."
              }
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 max-w-2xl">
              <div className="flex items-center justify-center lg:justify-start space-x-2 text-gray-300">
                <Clock className="w-5 h-5 text-racing-cyan" />
                <span>10 {isAlbanian ? 'min' : 'minutes'}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-2 text-gray-300">
                <span className="w-5 h-5 text-racing-lime text-lg font-bold">L</span>
                <span>1000 {isAlbanian ? 'Lekë' : 'Lek'}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-2 text-gray-300">
                <MapPin className="w-5 h-5 text-racing-orange" />
                <span>Vaqarr, {isAlbanian ? 'Tiranë' : 'Tirana'}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href={`/${lang}/booking`}
                className="bg-racing-lime hover:bg-racing-cyan text-black font-bold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-neon"
              >
                {isAlbanian ? 'REZERVO TANI' : 'BOOK NOW'}
              </Link>
              <a
                href="tel:+355684032373"
                className="flex items-center justify-center space-x-2 bg-transparent border-2 border-racing-lime text-racing-lime hover:bg-racing-lime hover:text-black font-bold py-4 px-8 rounded-lg transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                <span>+355 68 403 2373</span>
              </a>
            </div>
          </div>

          {/* Right Column - Track Showcase */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-gray-900 to-gray-900er rounded-2xl p-8 border border-racing-lime/20">
              {/* Track Layout Representation */}
              <div className="w-full h-full relative">
                <div className="absolute inset-0 border-4 border-racing-lime rounded-full opacity-80"></div>
                <div className="absolute inset-8 border-2 border-racing-cyan rounded-full opacity-60"></div>
                <div className="absolute inset-16 border border-racing-orange rounded-full opacity-40"></div>
                
                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <div className="text-4xl font-bold text-racing-lime mb-2">550m</div>
                  <div className="text-gray-300 mb-4">{isAlbanian ? 'Pistë Profesionale' : 'Professional Track'}</div>
                  <div className="text-2xl font-bold text-racing-cyan mb-1">12</div>
                  <div className="text-gray-300 text-sm">SODI RT8 Karts</div>
                  <div className="text-racing-orange font-bold mt-2">270cc</div>
                </div>
                
                {/* Racing Dots Animation */}
                <div className="absolute top-1/2 left-0 w-3 h-3 bg-racing-lime rounded-full animate-pulse"></div>
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-racing-cyan rounded-full animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 right-0 w-3 h-3 bg-racing-orange rounded-full animate-pulse delay-2000"></div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-racing-lime">80</div>
                <div className="text-gray-300 text-sm">km/h {isAlbanian ? 'max' : 'max'}</div>
              </div>
              <div className="bg-gray-900/50 border border-racing-cyan/20 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-racing-cyan">13</div>
                <div className="text-gray-300 text-sm">{isAlbanian ? 'vjet' : 'years'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center text-gray-400">
            <span className="text-sm mb-2">{isAlbanian ? 'Shiko më poshtë' : 'Scroll down'}</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}