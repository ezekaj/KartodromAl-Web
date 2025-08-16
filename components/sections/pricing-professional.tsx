'use client';

import { motion } from 'framer-motion';
import { 
  Clock, 
  Users, 
  Trophy, 
  Star, 
  CheckCircle, 
  Gift,
  Crown,
  Zap,
  Target
} from 'lucide-react';
import Link from 'next/link';
import { DashboardBackground, NeonGridBackground } from '@/components/backgrounds/racing-backgrounds';

interface PricingProfessionalProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Çmimet Tona',
    subtitle: 'Zgjedh paketën përfekte për eksperiencën tënde të kartingut',
    currency: 'Lekë',
    perPerson: 'për person',
    popular: 'Më i popullarizuari',
    premium: 'Premium',
    bookNow: 'REZERVO TANI',
    callForPrice: 'Na telefononi për çmim',
    packages: [
      {
        name: 'Standard',
        price: '1,000',
        duration: '10 minuta',
        description: 'Perfekt për fillestarët dhe eksperiencën e parë',
        features: [
          '10 minuta karting',
          'Helmeta profesionale',
          'Siguri e plotë',
          'Përvojë thjeshtë',
          'Udhëzime bazike'
        ],
        icon: Clock,
        popular: false,
        color: 'white'
      },
      {
        name: 'Premium',
        price: '2,500',
        duration: '30 minuta',
        description: 'Eksperiencë e zgjeruar me më shumë kohë në pistë',
        features: [
          '30 minuta karting',
          'Helmeta profesionale',
          'Siguri e plotë',
          'Kohëmatës i detajuar',
          'Analizë e performancës',
          'Certifikatë pjesëmarrjeje'
        ],
        icon: Trophy,
        popular: true,
        color: '#DC2626'
      },
      {
        name: 'VIP Experience',
        price: '5,000',
        duration: '60 minuta',
        description: 'Eksperienca ultimate me të gjitha përfitimet',
        features: [
          '60 minuta karting',
          'Helmeta dhe kostume profesionale',
          'Siguri maksimale',
          'Telemetri në kohë reale',
          'Video i personalizuar',
          'Çmim special',
          'Foto profesionale',
          'Certifikatë e fituesit'
        ],
        icon: Crown,
        popular: false,
        color: '#FFFFFF'
      }
    ],
    groupPackages: {
      title: 'Paketat Grupe',
      subtitle: 'Çmime speciale për grupe dhe evenimente',
      items: [
        {
          name: 'Grup i Vogël',
          people: '5-8 persona',
          discount: '15% zbritje',
          icon: Users
        },
        {
          name: 'Grup i Madh',
          people: '9-12 persona',
          discount: '25% zbritje',
          icon: Target
        },
        {
          name: 'Ngjarje Korporative',
          people: '12+ persona',
          discount: 'Çmim i negocueshëm',
          icon: Gift
        }
      ]
    }
  },
  en: {
    title: 'Our Pricing',
    subtitle: 'Choose the perfect package for your go-karting experience',
    currency: 'Lekë',
    perPerson: 'per person',
    popular: 'Most Popular',
    premium: 'Premium',
    bookNow: 'BOOK NOW',
    callForPrice: 'Call us for pricing',
    packages: [
      {
        name: 'Standard',
        price: '1,000',
        duration: '10 minutes',
        description: 'Perfect for beginners and first-time experience',
        features: [
          '10 minutes karting',
          'Professional helmets',
          'Full safety',
          'Simple experience',
          'Basic guidance'
        ],
        icon: Clock,
        popular: false,
        color: 'white'
      },
      {
        name: 'Premium',
        price: '2,500',
        duration: '30 minutes',
        description: 'Extended experience with more track time',
        features: [
          '30 minutes karting',
          'Professional helmets',
          'Full safety',
          'Detailed timing',
          'Performance analysis',
          'Participation certificate'
        ],
        icon: Trophy,
        popular: true,
        color: '#DC2626'
      },
      {
        name: 'VIP Experience',
        price: '5,000',
        duration: '60 minutes',
        description: 'Ultimate experience with all benefits',
        features: [
          '60 minutes karting',
          'Professional helmets & suits',
          'Maximum safety',
          'Real-time telemetry',
          'Personalized video',
          'Special prize',
          'Professional photos',
          'Winner certificate'
        ],
        icon: Crown,
        popular: false,
        color: '#FFFFFF'
      }
    ],
    groupPackages: {
      title: 'Group Packages',
      subtitle: 'Special rates for groups and events',
      items: [
        {
          name: 'Small Group',
          people: '5-8 people',
          discount: '15% discount',
          icon: Users
        },
        {
          name: 'Large Group',
          people: '9-12 people',
          discount: '25% discount',
          icon: Target
        },
        {
          name: 'Corporate Event',
          people: '12+ people',
          discount: 'Negotiable price',
          icon: Gift
        }
      ]
    }
  }
};

export function PricingProfessional({ lang }: PricingProfessionalProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="py-20 relative overflow-hidden" id="pricing">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
      
      {/* Racing Backgrounds */}
      <DashboardBackground />
      <NeonGridBackground />
      
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, #DC2626 2px, transparent 2px),
              radial-gradient(circle at 75% 75%, #FFFFFF 2px, transparent 2px)
            `,
            backgroundSize: '100px 100px',
            animation: 'float 8s ease-in-out infinite'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-racing-red/10 backdrop-blur-sm border border-racing-red/30 rounded-full mb-6"
          >
            <Star className="w-5 h-5 text-racing-red" />
            <span className="text-racing-red font-bold text-sm tracking-wide">PRICING</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4"
          >
            {t.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {t.packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`group relative ${pkg.popular ? 'lg:-mt-8' : ''}`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="px-4 py-2 bg-racing-red text-black font-bold text-sm rounded-full">
                      {t.popular}
                    </div>
                  </div>
                )}

                {/* Card Background */}
                <div className={`absolute inset-0 rounded-3xl border-2 transition-all duration-500 ${
                  pkg.popular 
                    ? 'border-racing-red/50 bg-gradient-to-br from-racing-red/5 via-black to-black' 
                    : 'border-white/10 bg-gradient-to-br from-white/5 via-black to-black group-hover:border-racing-red/30'
                }`} />
                
                {/* Glow Effect */}
                <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 ${
                  pkg.popular 
                    ? 'shadow-2xl shadow-racing-red/20' 
                    : 'shadow-2xl shadow-white/10'
                }`} />

                <div className="relative p-8">
                  {/* Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                      pkg.popular 
                        ? 'bg-racing-red/20 group-hover:bg-racing-red/30' 
                        : 'bg-white/10 group-hover:bg-racing-red/20'
                    }`}>
                      <Icon className={`w-8 h-8 transition-colors duration-500 ${
                        pkg.popular ? 'text-racing-red' : 'text-white group-hover:text-racing-red'
                      }`} />
                    </div>
                    {pkg.popular && (
                      <Zap className="w-6 h-6 text-racing-red animate-pulse" />
                    )}
                  </div>

                  {/* Package Name */}
                  <h3 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${
                    pkg.popular ? 'text-racing-red' : 'text-white group-hover:text-racing-red'
                  }`}>
                    {pkg.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-5xl font-black transition-colors duration-300 ${
                        pkg.popular ? 'text-white' : 'text-white'
                      }`}>
                        {pkg.price}
                      </span>
                      <span className="text-gray-400">{t.currency}</span>
                    </div>
                    <p className="text-gray-400 mt-1">{pkg.duration} • {t.perPerson}</p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${
                          pkg.popular ? 'text-racing-red' : 'text-gray-400 group-hover:text-racing-red'
                        }`} />
                        <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link href={`/${lang}/booking?package=${pkg.name.toLowerCase()}`}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-4 font-bold text-lg rounded-xl transition-all duration-300 ${
                        pkg.popular
                          ? 'bg-racing-red text-black hover:bg-racing-red/90 shadow-lg shadow-racing-red/25'
                          : 'bg-white/10 text-white border-2 border-white/20 hover:bg-racing-red hover:text-black hover:border-racing-red'
                      }`}
                    >
                      {t.bookNow}
                    </motion.button>
                  </Link>
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-4 right-4 w-20 h-20 rounded-full opacity-10 transition-all duration-500 ${
                  pkg.popular ? 'bg-racing-red' : 'bg-white group-hover:bg-racing-red'
                }`} />
              </motion.div>
            );
          })}
        </div>

        {/* Group Packages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-racing-red/5 via-white/5 to-racing-red/5 rounded-3xl p-8 border border-racing-red/20"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">{t.groupPackages.title}</h3>
            <p className="text-gray-400">{t.groupPackages.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.groupPackages.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group text-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-racing-red/30 transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-racing-red/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-racing-red/30 transition-all duration-300">
                    <Icon className="w-8 h-8 text-racing-red" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-racing-red transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-gray-400 mb-2">{item.people}</p>
                  <p className="text-racing-red font-bold">{item.discount}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-racing-red to-white text-black font-bold rounded-xl shadow-lg"
            >
              {t.callForPrice}
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-racing-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
    </section>
  );
}