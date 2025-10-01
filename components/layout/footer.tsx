import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

interface FooterProps {
  lang: string;
}

export function Footer({ lang }: FooterProps) {
  const isAlbanian = lang === 'sq';

  return (
    <footer className="bg-black border-t border-racing-red/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-racing-red rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div className="text-white">
                <div className="font-bold text-xl">KARTODROM ALBANIA</div>
                <div className="text-sm text-racing-red">{isAlbanian ? 'Që nga 2011' : 'Since 2011'}</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              {isAlbanian 
                ? "Kartodromi më profesional në Shqipëri. 550m pistë e jashtme me 12 kart SODI RT8. Mbi 50,000 klientë të kënaqur që nga viti 2011."
                : "Albania's most professional karting track. 550m outdoor track with 12 SODI RT8 karts. Over 50,000 satisfied customers since 2011."
              }
            </p>
            <div className="flex space-x-4">
              <Link
                href={`/${lang}/booking`}
                className="bg-racing-red hover:bg-racing-crimson text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                {isAlbanian ? 'REZERVO TANI' : 'BOOK NOW'}
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">{isAlbanian ? 'Kontakti' : 'Contact'}</h3>
            <div className="space-y-4">
              <a
                href="tel:+355684032373"
                className="flex items-center space-x-3 text-gray-300 hover:text-racing-red transition-colors"
              >
                <Phone className="w-5 h-5 text-racing-red" />
                <span>+355 68 403 2373</span>
              </a>
              <a
                href="mailto:kartodrom.al@hotmail.com"
                className="flex items-center space-x-3 text-gray-300 hover:text-racing-red transition-colors"
              >
                <Mail className="w-5 h-5 text-racing-red" />
                <span>kartodrom.al@hotmail.com</span>
              </a>
              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-racing-red mt-0.5" />
                <span>Vaqarr, 1km nga Kombinati<br />Tiranë, Shqipëri</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Clock className="w-5 h-5 text-racing-red" />
                <span>{isAlbanian ? 'E hapur çdo ditë' : 'Open daily'}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">{isAlbanian ? 'Lidhje' : 'Links'}</h3>
            <div className="space-y-3">
              <Link
                href={`/${lang}/rreth-nesh`}
                className="block text-gray-300 hover:text-racing-red transition-colors"
              >
                {isAlbanian ? 'Rreth Nesh' : 'About Us'}
              </Link>
              <Link
                href={`/${lang}/cmimet`}
                className="block text-gray-300 hover:text-racing-red transition-colors"
              >
                {isAlbanian ? 'Çmimet' : 'Pricing'}
              </Link>
              <Link
                href={`/${lang}/galeria`}
                className="block text-gray-300 hover:text-racing-red transition-colors"
              >
                {isAlbanian ? 'Galeria' : 'Gallery'}
              </Link>
              <Link
                href={`/${lang}/kontakt`}
                className="block text-gray-300 hover:text-racing-red transition-colors"
              >
                {isAlbanian ? 'Kontakt' : 'Contact'}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Kartodrom Albania. {isAlbanian ? 'Të gjitha të drejtat e rezervuara.' : 'All rights reserved.'}
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">
                {isAlbanian ? 'Vlerësuar' : 'Rated'} 4.8/5 ⭐
              </span>
              <span className="text-gray-400 text-sm">
                50,000+ {isAlbanian ? 'klientë' : 'customers'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}