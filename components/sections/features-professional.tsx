'use client';

import { motion } from 'framer-motion';
import { 
  Trophy, 
  Zap, 
  Shield, 
  Users, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle,
  Timer,
  Award
} from 'lucide-react';

interface FeaturesProfessionalProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Përse të zgjedhësh Kartodrom Albania?',
    subtitle: 'Krenohemi me eksperiencën më të mirë të kartingut në Shqipëri',
    features: [
      {
        icon: Trophy,
        title: 'Pista Profesionale 550m',
        description: 'E vetmja pistë profesionale e kartingut në Shqipëri me 11 kthesa dhe teknologji moderne',
        stats: '550m'
      },
      {
        icon: Zap,
        title: 'Karta SODI RT8 270cc',
        description: '12 karta të reja SODI RT8 me fuqi 270cc dhe siguri maksimale',
        stats: '270cc'
      },
      {
        icon: Shield,
        title: 'Siguri e Lartë',
        description: 'Barriera sigurie, helmetë profesionale dhe staf i trajnuar për sigurinë maksimale',
        stats: '100%'
      },
      {
        icon: Users,
        title: 'Kapacitet i Madh',
        description: 'Deri në 12 pjesëmarrës në të njëjtën kohë, perfekte për grupe dhe ngjarje',
        stats: '12+'
      },
      {
        icon: Clock,
        title: 'Hapur Çdo Ditë',
        description: 'Hapur 7 ditë në javë nga ora 10:00 deri në 22:00',
        stats: '7/7'
      },
      {
        icon: Star,
        title: 'Ndriçim LED për Natën',
        description: 'Sistem i plotë ndriçimi LED për gara natën dhe atmosferë unike',
        stats: 'LED'
      }
    ]
  },
  en: {
    title: 'Why Choose Kartodrom Albania?',
    subtitle: 'We pride ourselves on delivering the best go-karting experience in Albania',
    features: [
      {
        icon: Trophy,
        title: 'Professional 550m Track',
        description: 'The only professional go-kart track in Albania with 11 turns and modern technology',
        stats: '550m'
      },
      {
        icon: Zap,
        title: 'SODI RT8 270cc Karts',
        description: '12 brand new SODI RT8 karts with 270cc power and maximum safety',
        stats: '270cc'
      },
      {
        icon: Shield,
        title: 'High Safety Standards',
        description: 'Safety barriers, professional helmets, and trained staff for maximum security',
        stats: '100%'
      },
      {
        icon: Users,
        title: 'Large Capacity',
        description: 'Up to 12 participants at the same time, perfect for groups and events',
        stats: '12+'
      },
      {
        icon: Clock,
        title: 'Open Daily',
        description: 'Open 7 days a week from 10:00 AM to 10:00 PM',
        stats: '7/7'
      },
      {
        icon: Star,
        title: 'LED Night Lighting',
        description: 'Complete LED lighting system for night racing and unique atmosphere',
        stats: 'LED'
      }
    ]
  }
};

export function FeaturesProfessional({ lang }: FeaturesProfessionalProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-900" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #DC2626 1px, transparent 1px),
            linear-gradient(to bottom, #DC2626 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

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
            <Award className="w-5 h-5 text-racing-red" />
            <span className="text-racing-red font-bold text-sm tracking-wide">PREMIUM KARTING</span>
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

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {t.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                {/* Card Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-3xl border border-white/10 group-hover:border-racing-red/30 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-br from-racing-red/0 via-racing-red/0 to-racing-red/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                
                <div className="relative p-8">
                  {/* Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-racing-red/20 to-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Icon className="w-8 h-8 text-racing-red group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div className="px-3 py-1 bg-racing-red/10 rounded-full">
                      <span className="text-racing-red font-bold text-lg">{feature.stats}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-racing-red transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {feature.description}
                  </p>

                  {/* Hover Effect */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <CheckCircle className="w-6 h-6 text-racing-red" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 p-6 bg-gradient-to-r from-racing-red/10 via-white/10 to-racing-red/10 rounded-2xl border border-white/10">
            <div className="text-center">
              <div className="text-3xl font-black text-white mb-2">50,000+</div>
              <div className="text-gray-400">Happy Customers</div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="flex items-center gap-1 justify-center mb-2">
                <span className="text-3xl font-black text-white">4.8</span>
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              </div>
              <div className="text-gray-400">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="text-3xl font-black text-racing-red mb-2">13+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-racing-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
    </section>
  );
}