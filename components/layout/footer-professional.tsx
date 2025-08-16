'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, ChevronRight, Star } from 'lucide-react';

interface FooterProfessionalProps {
  lang: string;
}

const translations = {
  sq: {
    about: {
      title: 'Rreth Kartodrom Albania',
      description: 'Që nga 2011, ne jemi destinacioni kryesor për kartingun profesional në Shqipëri. Me pistën 550m dhe flotat SODI RT8, ofrojmë përvojën më të mirë të garës.'
    },
    quickLinks: {
      title: 'Lidhje të Shpejta',
      links: ['Ballina', 'Rreth Nesh', 'Çmimet', 'Galeria', 'Kontakt']
    },
    services: {
      title: 'Shërbimet',
      links: ['Karting Individual', 'Grupe & Ekipe', 'Festa Ditëlindjesh', 'Evente Korporative', 'Shkolla Kartingu']
    },
    contact: {
      title: 'Kontakt',
      address: 'Rruga Prushit, Vaqarr\n1km nga Kombinati, Tiranë',
      phone1: '+355 68 403 2373',
      phone2: '+355 69 211 4137',
      email: 'kartodrom.al@hotmail.com',
      hours: 'Çdo ditë: 10:00 - 22:00'
    },
    newsletter: {
      title: 'Newsletter',
      description: 'Merrni ofertat dhe lajmet më të fundit',
      placeholder: 'Email juaj',
      button: 'Abonohu'
    },
    bottom: {
      rights: '© 2024 Kartodrom Albania. Të gjitha të drejtat e rezervuara.',
      terms: 'Kushtet',
      privacy: 'Privatësia'
    }
  },
  en: {
    about: {
      title: 'About Kartodrom Albania',
      description: 'Since 2011, we are the premier destination for professional karting in Albania. With our 550m track and SODI RT8 fleet, we offer the best racing experience.'
    },
    quickLinks: {
      title: 'Quick Links',
      links: ['Home', 'About Us', 'Pricing', 'Gallery', 'Contact']
    },
    services: {
      title: 'Services',
      links: ['Individual Karting', 'Groups & Teams', 'Birthday Parties', 'Corporate Events', 'Karting School']
    },
    contact: {
      title: 'Contact',
      address: 'Rruga Prushit, Vaqarr\n1km from Kombinati, Tirana',
      phone1: '+355 68 403 2373',
      phone2: '+355 69 211 4137',
      email: 'kartodrom.al@hotmail.com',
      hours: 'Daily: 10:00 AM - 10:00 PM'
    },
    newsletter: {
      title: 'Newsletter',
      description: 'Get the latest offers and news',
      placeholder: 'Your email',
      button: 'Subscribe'
    },
    bottom: {
      rights: '© 2024 Kartodrom Albania. All rights reserved.',
      terms: 'Terms',
      privacy: 'Privacy'
    }
  }
};

export function FooterProfessional({ lang }: FooterProfessionalProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black pt-20 pb-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-racing-red/5 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-racing-red rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">KA</span>
              </div>
              <div>
                <h3 className="text-white font-bold">KARTODROM</h3>
                <p className="text-racing-red text-xs">ALBANIA</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">{t.about.description}</p>
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-racing-red text-racing-red" />
              ))}
              <span className="text-white font-bold ml-1">4.8</span>
            </div>
            <div className="flex gap-3">
              <a href="https://facebook.com/kartodrom.al" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-racing-red/20 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="https://instagram.com/gokartkartodrom" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-racing-red/20 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-racing-red/20 transition-colors">
                <Youtube className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">{t.quickLinks.title}</h3>
            <ul className="space-y-2">
              {t.quickLinks.links.map((link, index) => (
                <li key={index}>
                  <Link href={`/${lang}${index === 0 ? '' : '#' + link.toLowerCase().replace(' ', '-')}`} 
                    className="text-gray-400 hover:text-racing-red transition-colors flex items-center gap-2 group">
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">{t.services.title}</h3>
            <ul className="space-y-2">
              {t.services.links.map((service, index) => (
                <li key={index}>
                  <Link href={`/${lang}/services`} 
                    className="text-gray-400 hover:text-racing-red transition-colors flex items-center gap-2 group">
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">{t.contact.title}</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-racing-red flex-shrink-0 mt-0.5" />
                <p className="text-gray-400 text-sm whitespace-pre-line">{t.contact.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-racing-red" />
                <div>
                  <a href={`tel:${t.contact.phone1.replace(/\s/g, '')}`} className="text-gray-400 hover:text-racing-red transition-colors block text-sm">
                    {t.contact.phone1}
                  </a>
                  <a href={`tel:${t.contact.phone2.replace(/\s/g, '')}`} className="text-gray-400 hover:text-racing-red transition-colors block text-sm">
                    {t.contact.phone2}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-racing-red" />
                <a href={`mailto:${t.contact.email}`} className="text-gray-400 hover:text-racing-red transition-colors text-sm">
                  {t.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-racing-red" />
                <p className="text-gray-400 text-sm">{t.contact.hours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-racing-red/10 to-white/10 rounded-2xl p-8 mb-12 border border-white/10">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-white font-bold text-xl mb-2">{t.newsletter.title}</h3>
              <p className="text-gray-400">{t.newsletter.description}</p>
            </div>
            <form className="flex gap-3">
              <input
                type="email"
                placeholder={t.newsletter.placeholder}
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-racing-red focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-racing-red text-white font-bold rounded-lg hover:bg-racing-crimson transition-colors"
              >
                {t.newsletter.button}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">{t.bottom.rights}</p>
            <div className="flex gap-6">
              <Link href={`/${lang}/terms`} className="text-gray-400 hover:text-racing-red transition-colors text-sm">
                {t.bottom.terms}
              </Link>
              <Link href={`/${lang}/privacy`} className="text-gray-400 hover:text-racing-red transition-colors text-sm">
                {t.bottom.privacy}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}