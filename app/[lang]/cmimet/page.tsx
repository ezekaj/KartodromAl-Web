'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
// // import { useTranslations } from 'next-intl';
import { NeonButton } from '@/components/ui/neon-button';
import { 
  Package, 
  Clock, 
  Zap, 
  Users, 
  CheckCircle, 
  Star,
  Trophy,
  Gift,
  Building
} from 'lucide-react';
import Link from 'next/link';

interface PricingPackage {
  id: string;
  name: {
    en: string;
    sq: string;
  };
  description: {
    en: string;
    sq: string;
  };
  duration: number;
  laps: number;
  price: {
    amount: number;
    currency: string;
  };
  features: {
    en: string[];
    sq: string[];
  };
  popular?: boolean;
  category: 'individual' | 'group' | 'corporate';
  minParticipants?: number;
  maxParticipants?: number;
  includes: {
    equipment: boolean;
    briefing: boolean;
    timing: boolean;
    certificate: boolean;
  };
}

const categoryIcons = {
  individual: Trophy,
  group: Users,
  corporate: Building
};

export default function CmimetPage({
  params: { lang }
}: {
  params: { lang: string };
}) {
  // // const t = useTranslations();
  const [packages, setPackages] = useState<PricingPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await fetch('/api/pricing');
      const data = await response.json();
      if (data.success) {
        setPackages(data.packages);
      }
    } catch (error) {
      console.error('Failed to fetch packages:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPackages = selectedCategory === 'all' 
    ? packages 
    : packages.filter(pkg => pkg.category === selectedCategory);

  const categories = [
    { id: 'all', name: { en: 'All Packages', sq: 'Të Gjitha Paketat' } },
    { id: 'individual', name: { en: 'Individual', sq: 'Individuale' } },
    { id: 'group', name: { en: 'Group', sq: 'Grup' } },
    { id: 'corporate', name: { en: 'Corporate', sq: 'Korporative' } }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900er flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-racing-lime border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900er">
      
      <main className="pt-32">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-900er">
          <div className="max-w-6xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6"
            >
              <span className="bg-gradient-to-r from-racing-lime to-racing-cyan bg-clip-text text-transparent">
                {lang === 'sq' ? 'Çmimet Tona' : 'Our Pricing'}
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              {lang === 'sq' ? 'Zgjidhni paketën tuaj të preferuar dhe filloni aventurën' : 'Choose your preferred package and start the adventure'}
            </motion.p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 px-4 bg-gray-900/50">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap justify-center gap-4"
            >
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-racing-lime text-gray-900er shadow-neon'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  {category.name[lang as 'en' | 'sq']}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Packages Grid */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPackages.map((pkg, index) => {
                const CategoryIcon = categoryIcons[pkg.category];
                
                return (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className={`relative bg-gray-800/50 rounded-xl p-8 border-2 transition-all duration-300 ${
                      pkg.popular 
                        ? 'border-racing-lime shadow-neon bg-racing-lime/5' 
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    {/* Popular Badge */}
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <div className="bg-racing-lime text-gray-900er px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                          <Star className="w-4 h-4" />
                          POPULAR
                        </div>
                      </div>
                    )}

                    {/* Category Icon */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-racing-lime/10 rounded-lg border border-racing-lime/30">
                        <CategoryIcon className="w-6 h-6 text-racing-lime" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">
                          {pkg.name[lang as 'en' | 'sq']}
                        </h3>
                        <p className="text-gray-400 text-sm capitalize">
                          {pkg.category} Package
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {pkg.description[lang as 'en' | 'sq']}
                    </p>

                    {/* Key Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                        <Clock className="w-5 h-5 text-racing-cyan mx-auto mb-1" />
                        <p className="text-xs text-gray-400">Duration</p>
                        <p className="text-sm font-bold text-white">{pkg.duration} min</p>
                      </div>
                      <div className="text-center p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                        <Zap className="w-5 h-5 text-racing-cyan mx-auto mb-1" />
                        <p className="text-xs text-gray-400">Laps</p>
                        <p className="text-sm font-bold text-white">{pkg.laps}</p>
                      </div>
                    </div>

                    {/* Participants */}
                    {pkg.minParticipants && (
                      <div className="mb-6 p-3 bg-racing-cyan/5 border border-racing-cyan/20 rounded-lg">
                        <div className="flex items-center gap-2 text-racing-cyan">
                          <Users className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {pkg.minParticipants}-{pkg.maxParticipants} participants
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Features */}
                    <div className="mb-8">
                      <h4 className="text-sm font-bold text-gray-300 mb-3">INCLUDES:</h4>
                      <ul className="space-y-2">
                        {pkg.features[lang as 'en' | 'sq'].map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-300">
                            <CheckCircle className="w-4 h-4 text-racing-lime mt-0.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price */}
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-white mb-2">
                        {pkg.price.amount.toLocaleString()}
                        <span className="text-lg text-gray-400 ml-1">{pkg.price.currency}</span>
                      </div>
                      {pkg.category === 'group' && (
                        <p className="text-xs text-gray-400">per person</p>
                      )}
                    </div>

                    {/* Book Button */}
                    <Link href={`/${lang}/booking`}>
                      <NeonButton 
                        className="w-full"
                        variant={pkg.popular ? "primary" : "outline"}
                        size="lg"
                      >
                        {lang === 'sq' ? 'Rezervo Tani' : 'Book Now'}
                      </NeonButton>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Special Offers */}
        <section className="py-16 px-4 bg-gradient-to-t from-gray-900 to-black">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                <span className="text-racing-lime">Special</span> Offers
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                {lang === 'sq' 
                  ? 'Përfito nga ofertat tona speciale dhe zbritjet sezonale për një përvojë edhe më të shkëlqyeshme.'
                  : 'Take advantage of our special offers and seasonal discounts for an even more amazing experience.'
                }
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Group Discount */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-racing-lime/10 to-transparent p-8 rounded-xl border border-racing-lime/30"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-racing-lime/20 rounded-lg">
                    <Users className="w-8 h-8 text-racing-lime" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Group Discount</h3>
                    <p className="text-racing-lime font-bold">15% OFF</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">
                  {lang === 'sq' 
                    ? 'Grupe 8+ personash marrin 15% zbritje në të gjitha paketat.'
                    : 'Groups of 8+ people get 15% off all packages.'
                  }
                </p>
                <p className="text-sm text-gray-400">
                  Valid until end of month
                </p>
              </motion.div>

              {/* Birthday Special */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-racing-cyan/10 to-transparent p-8 rounded-xl border border-racing-cyan/30"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-racing-cyan/20 rounded-lg">
                    <Gift className="w-8 h-8 text-racing-cyan" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Birthday Special</h3>
                    <p className="text-racing-cyan font-bold">FREE CAKE</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">
                  {lang === 'sq' 
                    ? 'Festojini ditëlindjet me ne dhe merrni një tortë falas!'
                    : 'Celebrate birthdays with us and get a free cake!'
                  }
                </p>
                <p className="text-sm text-gray-400">
                  Minimum 5 people required
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Frequently Asked <span className="text-racing-lime">Questions</span>
              </h2>
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  q: { en: 'What is included in the price?', sq: 'Çfarë përfshihet në çmim?' },
                  a: { en: 'All packages include safety equipment, track briefing, timing system, and performance report.', sq: 'Të gjitha paketat përfshijnë pajisjet e sigurisë, udhëzimet e pistës, sistemin e kohëmatjes dhe raportin e performancës.' }
                },
                {
                  q: { en: 'Do I need a driving license?', sq: 'A më duhet patentë shoferi?' },
                  a: { en: 'No driving license required. Minimum age is 12 years old with adult supervision.', sq: 'Nuk kërkohet patentë shoferi. Mosha minimale është 12 vjeç me mbikëqyrjen e të rriturve.' }
                },
                {
                  q: { en: 'Can I book in advance?', sq: 'A mund të rezervoj paraprakisht?' },
                  a: { en: 'Yes, we recommend booking in advance, especially for weekends and group events.', sq: 'Po, rekomandojmë rezervimin paraprakisht, veçanërisht për fundjavat dhe eventet e grupeve.' }
                },
                {
                  q: { en: 'What happens if it rains?', sq: 'Çfarë ndodh nëse bie shi?' },
                  a: { en: 'Our track is all-weather. We provide wet weather tires and continue racing safely.', sq: 'Pista jonë është për të gjitha mot. Ofrojmë goma për mot të lagësht dhe vazhdojmë garat në mënyrë të sigurt.' }
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800/30 rounded-lg p-6 border border-gray-700"
                >
                  <h3 className="text-lg font-bold text-white mb-3">
                    {faq.q[lang as 'en' | 'sq']}
                  </h3>
                  <p className="text-gray-300">
                    {faq.a[lang as 'en' | 'sq']}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              Ready to <span className="neon-text">Race</span>?
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 mb-8"
            >
              {lang === 'sq' 
                ? 'Rezervo paketën tënde të preferuar dhe fillo aventurën!'
                : 'Book your preferred package and start the adventure!'
              }
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link href={`/${lang}/booking`}>
                <NeonButton size="xl" className="px-8">
                  {lang === 'sq' ? 'Rezervo Tani' : 'Book Now'}
                </NeonButton>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

    </div>
  );
}