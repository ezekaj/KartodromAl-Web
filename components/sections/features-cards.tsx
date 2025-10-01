'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, Trophy, Users, Clock, Gauge, HardHat, Flag } from 'lucide-react';

interface FeaturesCardsProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Pse të Zgjidhni',
    subtitle: 'KARTODROM ALBANIA',
    description: 'Eksperienca jonë 13-vjeçare na bën liderë të padiskutueshëm në industrinë e kartingut',
    features: [
      {
        icon: Gauge,
        title: 'Karta SODI RT8',
        description: '12 karta profesionale 270cc për performancë maksimale',
        color: 'from-racing-lime to-green-400'
      },
      {
        icon: Shield,
        title: '100% Siguri',
        description: 'Zero aksidente të rënda që nga 2011, staf i trajnuar',
        color: 'from-racing-cyan to-blue-400'
      },
      {
        icon: Trophy,
        title: '550m Pistë',
        description: 'Pista më e madhe në Shqipëri me ndriçim LED',
        color: 'from-orange-500 to-red-500'
      },
      {
        icon: Users,
        title: '50,000+ Klientë',
        description: 'Besimi i mijëra familjeve dhe entuziastëve',
        color: 'from-purple-500 to-pink-500'
      },
      {
        icon: Clock,
        title: 'Hapur Çdo Ditë',
        description: '10:00 - 22:00, 7 ditë në javë',
        color: 'from-yellow-500 to-orange-500'
      },
      {
        icon: HardHat,
        title: 'Pajisje Falas',
        description: 'Helmetë dhe pajisje sigurie të përfshira',
        color: 'from-indigo-500 to-purple-500'
      }
    ]
  },
  en: {
    title: 'Why Choose',
    subtitle: 'KARTODROM ALBANIA',
    description: 'Our 13-year experience makes us the undisputed leader in the karting industry',
    features: [
      {
        icon: Gauge,
        title: 'SODI RT8 Karts',
        description: '12 professional 270cc karts for maximum performance',
        color: 'from-racing-lime to-green-400'
      },
      {
        icon: Shield,
        title: '100% Safety',
        description: 'Zero serious accidents since 2011, trained staff',
        color: 'from-racing-cyan to-blue-400'
      },
      {
        icon: Trophy,
        title: '550m Track',
        description: 'Largest track in Albania with LED lighting',
        color: 'from-orange-500 to-red-500'
      },
      {
        icon: Users,
        title: '50,000+ Customers',
        description: 'Trusted by thousands of families and enthusiasts',
        color: 'from-purple-500 to-pink-500'
      },
      {
        icon: Clock,
        title: 'Open Daily',
        description: '10:00 AM - 10:00 PM, 7 days a week',
        color: 'from-yellow-500 to-orange-500'
      },
      {
        icon: HardHat,
        title: 'Free Equipment',
        description: 'Helmets and safety equipment included',
        color: 'from-indigo-500 to-purple-500'
      }
    ]
  }
};

export function FeaturesCards({ lang }: FeaturesCardsProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="py-24 bg-gradient-to-b from-black via-gray-900/50 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-racing-lime/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-racing-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-4">
            <span className="text-white">{t.title}</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-racing-lime to-racing-cyan">
              {t.subtitle}
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.description}</p>
          <div className="flex justify-center gap-2 mt-6">
            <div className="w-12 h-1 bg-racing-lime rounded-full" />
            <div className="w-12 h-1 bg-racing-cyan rounded-full" />
            <div className="w-12 h-1 bg-racing-lime rounded-full" />
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-racing-lime/20 to-racing-cyan/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 h-full hover:border-racing-lime/30 transition-all duration-300">
                  {/* Icon Container */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                  
                  {/* Hover effect line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-racing-lime to-racing-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href={`/${lang}/booking`}>
            <button className="px-8 py-4 bg-racing-lime text-black font-black rounded-xl hover:bg-racing-lime/90 transition-all shadow-lg shadow-racing-lime/25 hover:shadow-xl hover:shadow-racing-lime/40">
              {lang === 'sq' ? 'REZERVO AVENTURËN TËNDE' : 'BOOK YOUR ADVENTURE'}
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}