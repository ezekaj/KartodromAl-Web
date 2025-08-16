'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Shield, Clock } from 'lucide-react';

interface AboutSectionProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Rreth Nesh',
    subtitle: 'Lideri i Kartingut në Shqipëri',
    description: 'Që nga viti 2011, Kartodrom Albania ka qenë destinacioni kryesor për dashamirësit e shpejtësisë dhe adrenalimit në Tiranë.',
    features: [
      {
        icon: Trophy,
        title: '13+ Vite Eksperiencë',
        description: 'Pionierë të kartingut profesional në Shqipëri'
      },
      {
        icon: Users,
        title: '50,000+ Klientë',
        description: 'Besimi i mijëra familjeve dhe entuziastëve të garës'
      },
      {
        icon: Shield,
        title: '100% Siguri',
        description: 'Zero aksidente të rënda që nga hapja'
      },
      {
        icon: Clock,
        title: 'Hapur Çdo Ditë',
        description: 'Shërbim profesional 7 ditë në javë'
      }
    ],
    content: [
      'Pista jonë 550 metra është ndërtuar sipas standardeve ndërkombëtare, duke ofruar sfida teknike për çdo nivel aftësie.',
      'Me 12 karta SODI RT8 270cc, ne ofrojmë përvojën më autentike të garës në rajon.',
      'Stafi ynë profesional siguron që çdo vizitë të jetë e sigurt, emocionuese dhe e paharrueshme.'
    ]
  },
  en: {
    title: 'About Us',
    subtitle: "Albania's Leading Karting Facility",
    description: 'Since 2011, Kartodrom Albania has been the premier destination for speed and adrenaline enthusiasts in Tirana.',
    features: [
      {
        icon: Trophy,
        title: '13+ Years Experience',
        description: 'Pioneers of professional karting in Albania'
      },
      {
        icon: Users,
        title: '50,000+ Customers',
        description: 'Trusted by thousands of families and racing enthusiasts'
      },
      {
        icon: Shield,
        title: '100% Safety',
        description: 'Zero serious accidents since opening'
      },
      {
        icon: Clock,
        title: 'Open Daily',
        description: 'Professional service 7 days a week'
      }
    ],
    content: [
      'Our 550-meter track is built to international standards, offering technical challenges for every skill level.',
      'With 12 SODI RT8 270cc karts, we provide the most authentic racing experience in the region.',
      'Our professional staff ensures that every visit is safe, thrilling, and unforgettable.'
    ]
  }
};

export function AboutClean({ lang }: AboutSectionProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.title}</h2>
          <p className="text-xl text-racing-lime">{t.subtitle}</p>
          <div className="w-24 h-1 bg-racing-lime mx-auto mt-4" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-300 text-lg text-center max-w-3xl mx-auto mb-12"
        >
          {t.description}
        </motion.p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur rounded-lg p-6 border border-white/10 hover:border-racing-lime/30 transition-all"
              >
                <Icon className="w-10 h-10 text-racing-lime mb-4" />
                <h3 className="text-white font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {t.content.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="text-gray-300 mb-4 text-center"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}