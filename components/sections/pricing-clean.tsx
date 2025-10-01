'use client';

import { motion } from 'framer-motion';
import { Check, Users, Trophy, Star } from 'lucide-react';
import Link from 'next/link';

interface PricingSectionProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Çmimet',
    subtitle: 'Çmime të thjeshta dhe transparente',
    packages: [
      {
        name: 'Standard',
        price: '1,000',
        currency: 'Lekë',
        duration: '10 minuta',
        description: 'Perfekt për fillestarët',
        features: [
          'Kartë SODI RT8 270cc',
          'Instruktim bazik',
          'Pajisje sigurie',
          'Koha e regjistruar'
        ],
        cta: 'Rezervo Tani',
        popular: false
      },
      {
        name: 'Grup 5+',
        price: '900',
        currency: 'Lekë/person',
        duration: '10 minuta',
        description: 'Ideal për grupe',
        features: [
          'Të gjitha përfitimet Standard',
          '10% zbritje',
          'Rezervim prioritar',
          'Foto grupi falas'
        ],
        cta: 'Rezervo Grupin',
        popular: true
      },
      {
        name: 'Festë/Event',
        price: 'Kontakto',
        currency: '',
        duration: 'Personalizuar',
        description: 'Evente private',
        features: [
          'Pistë ekskluzive',
          'Kohë e personalizuar',
          'Catering opsional',
          'Organizim i plotë eventi'
        ],
        cta: 'Kontakto',
        popular: false
      }
    ]
  },
  en: {
    title: 'Pricing',
    subtitle: 'Simple and transparent pricing',
    packages: [
      {
        name: 'Standard',
        price: '1,000',
        currency: 'Lekë',
        duration: '10 minutes',
        description: 'Perfect for beginners',
        features: [
          'SODI RT8 270cc Kart',
          'Basic instruction',
          'Safety equipment',
          'Recorded lap time'
        ],
        cta: 'Book Now',
        popular: false
      },
      {
        name: 'Group 5+',
        price: '900',
        currency: 'Lekë/person',
        duration: '10 minutes',
        description: 'Ideal for groups',
        features: [
          'All Standard benefits',
          '10% discount',
          'Priority booking',
          'Free group photo'
        ],
        cta: 'Book Group',
        popular: true
      },
      {
        name: 'Party/Event',
        price: 'Contact',
        currency: '',
        duration: 'Custom',
        description: 'Private events',
        features: [
          'Exclusive track',
          'Custom timing',
          'Optional catering',
          'Full event planning'
        ],
        cta: 'Contact Us',
        popular: false
      }
    ]
  }
};

export function PricingClean({ lang }: PricingSectionProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.title}</h2>
          <p className="text-xl text-gray-300">{t.subtitle}</p>
          <div className="w-24 h-1 bg-racing-lime mx-auto mt-4" />
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {t.packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-white/5 backdrop-blur rounded-2xl p-8 border ${
                pkg.popular 
                  ? 'border-racing-lime shadow-lg shadow-racing-lime/20' 
                  : 'border-white/10'
              } hover:border-racing-lime/50 transition-all`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-racing-lime text-black px-4 py-1 rounded-full text-sm font-bold">
                    POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-gray-400 text-sm">{pkg.description}</p>
              </div>

              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-racing-lime">{pkg.price}</span>
                  {pkg.currency && (
                    <span className="text-gray-400 text-sm">{pkg.currency}</span>
                  )}
                </div>
                <p className="text-gray-400 text-sm mt-1">{pkg.duration}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-racing-lime flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href={pkg.price === 'Contact' || pkg.price === 'Kontakto' ? `tel:+355684032373` : `/${lang}/booking`}>
                <button className={`w-full py-3 rounded-lg font-bold transition-all ${
                  pkg.popular 
                    ? 'bg-racing-lime text-black hover:bg-racing-lime/90' 
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                }`}>
                  {pkg.cta}
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12 text-gray-400"
        >
          <p className="mb-2">
            {lang === 'sq' 
              ? 'Të gjitha çmimet përfshijnë TVSH. Pajisjet e sigurisë ofrohen falas.'
              : 'All prices include VAT. Safety equipment provided free of charge.'}
          </p>
          <p>
            {lang === 'sq'
              ? 'Për rezervime të mëdha ose kërkesa speciale, na kontaktoni:'
              : 'For large bookings or special requests, contact us:'}
            {' '}
            <a href="tel:+355684032373" className="text-racing-lime hover:underline">
              +355 68 403 2373
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}