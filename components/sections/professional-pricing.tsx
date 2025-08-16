'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Zap, 
  Clock, 
  Users, 
  Trophy,
  Star,
  Check,
  Gift,
  Calendar,
  Phone,
  Crown,
  Sparkles,
  Timer,
  Medal,
  Target
} from 'lucide-react';

interface ProfessionalPricingProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Çmimet Tona',
    title: 'Zgjidhni Paketën',
    subtitle: 'Tuaj Ideale',
    description: 'Çmimet transparente, pa kosto të fshehura. Zgjidhni paketën që ju përshtatet më mirë dhe filloni aventurën tuaj të racing-ut.',
    currency: 'Lekë',
    popular: 'MË E POPULLARIZUAR',
    recommended: 'E REKOMANDUAR',
    bestValue: 'VLERA MË E MIRË',
    bookNow: 'Rezervo Tani',
    callUs: 'Na Telefononi',
    packages: [
      {
        name: 'Quick Race',
        subtitle: 'Për fillestaret',
        price: 1000,
        duration: '10 minuta',
        originalPrice: null,
        badge: null,
        popular: false,
        features: [
          'Sesion racing 10 minuta',
          'Helmet dhe kombinatore sigurie',
          'Instruktazh profesional',
          'Fotografi falas',
          'Telemetri bazik'
        ],
        notIncluded: []
      },
      {
        name: 'Pro Experience',
        subtitle: 'Për entuziastët',
        price: 1800,
        duration: '20 minuta',
        originalPrice: 2000,
        badge: 'POPULAR',
        popular: true,
        features: [
          'Sesion racing 20 minuta',
          'Helmet dhe kombinatore premium',
          'Coaching profesional 1-në-1',
          'Analizë e detajuar e performancës',
          'Fotografi dhe video',
          'Certifikatë pjesëmarrjeje',
          'Telemetri i avancuar',
          'Raporti i performancës'
        ],
        notIncluded: []
      },
      {
        name: 'Champion Package',
        subtitle: 'Përvojë e plotë',
        price: 3500,
        duration: '45 minuta',
        originalPrice: 4000,
        badge: 'BEST VALUE',
        popular: false,
        features: [
          'Sesion racing 45 minuta',
          'Pajisje profesionale premium',
          'Trajner personal i dedikuar',
          'Analiza video e detajuar',
          'Fotoshoot profesional',
          'Çertifikatë "Champion"',
          'Telemetri i plotë + statistika',
          'Konkurrim me kohën më të mirë',
          'Dhuratë "Champion" memoriale'
        ],
        notIncluded: []
      },
      {
        name: 'Group Event',
        subtitle: 'Për grupe dhe familje',
        price: 8000,
        duration: '2 orë',
        originalPrice: null,
        badge: 'RECOMMENDED',
        popular: false,
        features: [
          'Deri në 8 pjesëmarrës',
          'Gara e organizuar me sistem pikësh',
          'Ceremonia e shpërblimit',
          'Trajner i dedikuar për grupin',
          'Fotografi dhe video grupi',
          'Kupë për 3 vendet e para',
          'Analizë grupore e performancës',
          'Refreshment në lounge'
        ],
        notIncluded: []
      }
    ],
    addons: {
      title: 'Shërbime Shtesë',
      list: [
        { name: 'Fotografi Profesionale', price: 500, icon: 'camera' },
        { name: 'Video Highlight', price: 800, icon: 'video' },
        { name: 'Coaching Shtesë (30 min)', price: 1200, icon: 'user' },
        { name: 'Analizë Telemetrike', price: 600, icon: 'chart' }
      ]
    },
    guarantee: {
      title: '100% Garanci Kënaqësie',
      description: 'Nëse nuk jeni të kënaqur plotësisht, ne do t\'ju kthejmë paratë ose do t\'ju ofrojmë një sesion falas.'
    },
    contact: {
      title: 'Pyetje ose Rezervime të Personalizuara?',
      subtitle: 'Na kontaktoni për ofertat e personalizuara',
      phone: '+355 68 403 2373',
      email: 'info@kartodrom.al'
    }
  },
  en: {
    badge: 'Our Pricing',
    title: 'Choose Your',
    subtitle: 'Ideal Package',
    description: 'Transparent pricing with no hidden costs. Choose the package that suits you best and start your racing adventure.',
    currency: 'Lekë',
    popular: 'MOST POPULAR',
    recommended: 'RECOMMENDED',
    bestValue: 'BEST VALUE',
    bookNow: 'Book Now',
    callUs: 'Call Us',
    packages: [
      {
        name: 'Quick Race',
        subtitle: 'For beginners',
        price: 1000,
        duration: '10 minutes',
        originalPrice: null,
        badge: null,
        popular: false,
        features: [
          '10-minute racing session',
          'Helmet and safety suit',
          'Professional briefing',
          'Free photography',
          'Basic telemetry'
        ],
        notIncluded: []
      },
      {
        name: 'Pro Experience',
        subtitle: 'For enthusiasts',
        price: 1800,
        duration: '20 minutes',
        originalPrice: 2000,
        badge: 'POPULAR',
        popular: true,
        features: [
          '20-minute racing session',
          'Premium helmet and suit',
          '1-on-1 professional coaching',
          'Detailed performance analysis',
          'Photography and video',
          'Participation certificate',
          'Advanced telemetry',
          'Performance report'
        ],
        notIncluded: []
      },
      {
        name: 'Champion Package',
        subtitle: 'Complete experience',
        price: 3500,
        duration: '45 minutes',
        originalPrice: 4000,
        badge: 'BEST VALUE',
        popular: false,
        features: [
          '45-minute racing session',
          'Premium professional equipment',
          'Dedicated personal trainer',
          'Detailed video analysis',
          'Professional photoshoot',
          '"Champion" certificate',
          'Full telemetry + statistics',
          'Best lap time competition',
          'Commemorative "Champion" gift'
        ],
        notIncluded: []
      },
      {
        name: 'Group Event',
        subtitle: 'For groups and families',
        price: 8000,
        duration: '2 hours',
        originalPrice: null,
        badge: 'RECOMMENDED',
        popular: false,
        features: [
          'Up to 8 participants',
          'Organized race with point system',
          'Award ceremony',
          'Dedicated group trainer',
          'Group photography and video',
          'Trophies for top 3 places',
          'Group performance analysis',
          'Refreshments in lounge'
        ],
        notIncluded: []
      }
    ],
    addons: {
      title: 'Additional Services',
      list: [
        { name: 'Professional Photography', price: 500, icon: 'camera' },
        { name: 'Video Highlights', price: 800, icon: 'video' },
        { name: 'Extra Coaching (30 min)', price: 1200, icon: 'user' },
        { name: 'Telemetry Analysis', price: 600, icon: 'chart' }
      ]
    },
    guarantee: {
      title: '100% Satisfaction Guarantee',
      description: 'If you\'re not completely satisfied, we\'ll refund your money or offer you a free session.'
    },
    contact: {
      title: 'Questions or Custom Bookings?',
      subtitle: 'Contact us for personalized offers',
      phone: '+355 68 403 2373',
      email: 'info@kartodrom.al'
    }
  }
};

const badgeColors = {
  POPULAR: 'bg-racing-lime text-black',
  'BEST VALUE': 'bg-racing-orange text-white',
  RECOMMENDED: 'bg-racing-cyan text-black'
};

const addonIcons = {
  camera: Clock,
  video: Trophy,
  user: Users,
  chart: Target
};

export function ProfessionalPricing({ lang }: ProfessionalPricingProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-racing-lime/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-racing-cyan/5 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-racing-orange/3 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        
        {/* Money pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `repeating-radial-gradient(circle at 50% 50%, rgba(57, 255, 20, 0.3), rgba(57, 255, 20, 0.3) 2px, transparent 2px, transparent 50px)`
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-racing-lime/10 to-racing-cyan/10 border border-racing-lime/20 rounded-full">
              <Star className="w-5 h-5 text-racing-lime mr-2" />
              <span className="text-racing-lime font-semibold text-sm tracking-wide uppercase">
                {t.badge}
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4"
          >
            {t.title}
            <br />
            <span className="text-racing-lime">{t.subtitle}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {t.packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative ${pkg.popular ? 'lg:scale-110 lg:z-10' : ''}`}
            >
              {/* Background glow - stronger for popular */}
              <div className={`absolute -inset-1 ${
                pkg.popular 
                  ? 'bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-30 group-hover:opacity-40' 
                  : 'bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-20 group-hover:opacity-25'
              } transition-opacity duration-300`}></div>
              
              {/* Card */}
              <div className={`relative bg-black/90 backdrop-blur-xl border rounded-3xl p-8 h-full transition-all duration-300 ${
                pkg.popular 
                  ? 'border-racing-lime/40 group-hover:border-racing-lime/50' 
                  : 'border-white/10 group-hover:border-racing-lime/30'
              }`}>
                
                {/* Badge */}
                {pkg.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider ${
                      badgeColors[pkg.badge as keyof typeof badgeColors] || 'bg-racing-lime text-black'
                    }`}>
                      {pkg.badge}
                    </div>
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center ${
                    pkg.popular 
                      ? 'bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20' 
                      : 'bg-gradient-to-br from-racing-lime/10 to-racing-cyan/10'
                  }`}>
                    {pkg.name === 'Quick Race' && <Timer className="w-8 h-8 text-racing-lime" />}
                    {pkg.name === 'Pro Experience' && <Zap className="w-8 h-8 text-racing-lime" />}
                    {pkg.name === 'Champion Package' && <Crown className="w-8 h-8 text-racing-lime" />}
                    {pkg.name === 'Group Event' && <Users className="w-8 h-8 text-racing-lime" />}
                  </div>

                  <h3 className={`text-xl font-bold mb-2 ${
                    pkg.popular ? 'text-racing-lime' : 'text-white'
                  }`}>
                    {pkg.name}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-6">{pkg.subtitle}</p>

                  {/* Price */}
                  <div className="mb-6">
                    {pkg.originalPrice && (
                      <div className="text-gray-500 text-sm line-through mb-1">
                        {pkg.originalPrice} {t.currency}
                      </div>
                    )}
                    <div className="flex items-center justify-center gap-2">
                      <span className={`text-4xl font-black ${
                        pkg.popular ? 'text-racing-lime' : 'text-white'
                      }`}>
                        {pkg.price.toLocaleString()}
                      </span>
                      <div className="text-left">
                        <div className="text-gray-400 text-sm">{t.currency}</div>
                        <div className="text-xs text-gray-500">{pkg.duration}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        pkg.popular ? 'bg-racing-lime/20' : 'bg-racing-cyan/20'
                      }`}>
                        <Check className={`w-3 h-3 ${
                          pkg.popular ? 'text-racing-lime' : 'text-racing-cyan'
                        }`} />
                      </div>
                      <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Link href={`/${lang}/booking`}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-4 font-bold rounded-xl transition-all duration-300 ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-racing-lime to-racing-cyan text-black shadow-lg shadow-racing-lime/25 hover:shadow-racing-lime/40'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                    }`}
                  >
                    {t.bookNow}
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-20 group-hover:opacity-25 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-8 h-8 text-racing-lime" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{t.addons.title}</h3>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {t.addons.list.map((addon, index) => {
                  const IconComponent = addonIcons[addon.icon as keyof typeof addonIcons];
                  
                  return (
                    <div key={index} className="group/addon relative">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-2xl blur opacity-0 group-hover/addon:opacity-20 transition-opacity duration-300"></div>
                      <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 group-hover/addon:border-racing-lime/30">
                        
                        <div className="w-12 h-12 bg-racing-cyan/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                          <IconComponent className="w-6 h-6 text-racing-cyan" />
                        </div>

                        <h4 className="text-white font-semibold text-sm mb-2">{addon.name}</h4>
                        <div className="text-racing-lime font-bold">
                          {addon.price} {t.currency}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Guarantee & Contact Section */}
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Guarantee */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-20 group-hover:opacity-25 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              
              <div className="w-16 h-16 bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-racing-lime" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{t.guarantee.title}</h3>
              <p className="text-gray-300 leading-relaxed">{t.guarantee.description}</p>

              <div className="flex items-center gap-2 mt-6 text-racing-lime">
                <Medal className="w-5 h-5" />
                <span className="font-semibold">13+ Years of Excellence</span>
              </div>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-cyan to-racing-lime rounded-3xl blur opacity-20 group-hover:opacity-25 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              
              <div className="w-16 h-16 bg-gradient-to-br from-racing-cyan/20 to-racing-lime/20 rounded-2xl flex items-center justify-center mb-6">
                <Phone className="w-8 h-8 text-racing-cyan" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{t.contact.title}</h3>
              <p className="text-gray-300 mb-6">{t.contact.subtitle}</p>

              <div className="space-y-4">
                <a href={`tel:${t.contact.phone}`} className="flex items-center gap-3 text-racing-lime hover:text-racing-cyan transition-colors">
                  <Phone className="w-5 h-5" />
                  <span className="font-semibold">{t.contact.phone}</span>
                </a>
                
                <a href={`mailto:${t.contact.email}`} className="flex items-center gap-3 text-racing-cyan hover:text-racing-lime transition-colors">
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold">{t.contact.email}</span>
                </a>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-6 py-3 bg-gradient-to-r from-racing-cyan to-racing-lime text-black font-bold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                {t.callUs}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}