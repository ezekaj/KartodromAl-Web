'use client';

import { motion } from 'framer-motion';
import { 
  Zap, 
  Shield, 
  Timer, 
  Trophy, 
  Users, 
  Settings,
  Camera,
  Headphones,
  MapPin,
  Star,
  Award,
  Target
} from 'lucide-react';

interface ProfessionalFeaturesProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Përse na zgjidhni ne',
    title: 'Përvojë Profesionale',
    subtitle: 'në Çdo Detaj',
    description: 'Kartodrom Albania ofron më shumë se thjesht karting - ne ofrojmë përvojë të plotë racing-u me teknologji të avancuar dhe shërbim profesional.',
    features: [
      {
        title: 'Karta SODI RT8 270cc',
        description: 'Karta më të avancuara në treg, importuar direkt nga Franca. Motorë 4-kohësh me performancë të lartë.',
        details: ['270cc Honda Engine', '60+ km/h shpejtësi', 'Transmission automatik', 'Sistem sigurie i avancuar']
      },
      {
        title: 'Pista 550m Profesionale',
        description: 'Pista më e gjatë në Shqipëri, projektuar nga specialistë ndërkombëtarë për përvojë optimale racing.',
        details: ['550m gjatësi totale', '8-12m gjerësi', '14 kthesa teknike', 'Asfalt i specializuar']
      },
      {
        title: 'Sistem Telemetrik',
        description: 'Teknologji e avancuar që regjistron të gjitha të dhënat e performancës suaj në kohë reale.',
        details: ['Kohët e xhiros', 'Shpejtësi maksimale', 'Analiza e performancës', 'Statistika të detajuara']
      },
      {
        title: 'Siguri Maksimale',
        description: 'Standarde ndërkombëtare të sigurisë me pajisje mbrojtëse të certifikuara dhe staff të trajnuar.',
        details: ['Helmetat FIA', 'Pengesa sigurie', 'Staff i trajnuar', 'Ambulancë në vend']
      },
      {
        title: 'Ambiente Moderne',
        description: 'Ambiente të reja dhe të rehatshme për një përvojë të përsosur para dhe pas garës.',
        details: ['Lounge zone', 'Kafene & Bar', 'Parking privat', 'WiFi falas']
      },
      {
        title: 'Shërbim 24/7',
        description: 'Ekipi ynë është i gatshëm të ju ndihmojë në çdo moment për të garantuar përvojën më të mirë.',
        details: ['Rezervime online', 'Asistencë teknike', 'Fotografi profesionale', 'Livestream racing']
      }
    ],
    cta: 'Rezervo Tani',
    phone: 'Telefono: +355 68 403 2373'
  },
  en: {
    badge: 'Why choose us',
    title: 'Professional Experience',
    subtitle: 'in Every Detail',
    description: 'Kartodrom Albania offers more than just go-karting - we provide a complete racing experience with advanced technology and professional service.',
    features: [
      {
        title: 'SODI RT8 270cc Karts',
        description: 'The most advanced karts on the market, imported directly from France. High-performance 4-stroke engines.',
        details: ['270cc Honda Engine', '60+ km/h speed', 'Automatic transmission', 'Advanced safety system']
      },
      {
        title: '550m Professional Track',
        description: 'The longest track in Albania, designed by international specialists for optimal racing experience.',
        details: ['550m total length', '8-12m width', '14 technical turns', 'Specialized asphalt']
      },
      {
        title: 'Telemetry System',
        description: 'Advanced technology that records all your performance data in real-time.',
        details: ['Lap times', 'Maximum speeds', 'Performance analysis', 'Detailed statistics']
      },
      {
        title: 'Maximum Safety',
        description: 'International safety standards with certified protective equipment and trained staff.',
        details: ['FIA helmets', 'Safety barriers', 'Trained staff', 'On-site ambulance']
      },
      {
        title: 'Modern Facilities',
        description: 'New and comfortable facilities for a perfect experience before and after racing.',
        details: ['Lounge area', 'Cafe & Bar', 'Private parking', 'Free WiFi']
      },
      {
        title: '24/7 Service',
        description: 'Our team is ready to help you at any time to guarantee the best experience.',
        details: ['Online booking', 'Technical assistance', 'Professional photography', 'Racing livestream']
      }
    ],
    cta: 'Book Now',
    phone: 'Call: +355 68 403 2373'
  }
};

const featureIcons = [Zap, Target, Timer, Shield, Users, Headphones];

export function ProfessionalFeatures({ lang }: ProfessionalFeaturesProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-racing-lime/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-32 right-16 w-80 h-80 bg-racing-cyan/10 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-racing-orange/5 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(57, 255, 20, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(57, 255, 20, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        />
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
              <Award className="w-5 h-5 text-racing-lime mr-2" />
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

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {t.features.map((feature, index) => {
            const IconComponent = featureIcons[index];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Card Background Glow */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                
                {/* Card */}
                <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-full hover:bg-black/90 transition-all duration-300 group-hover:border-racing-lime/30">
                  
                  {/* Icon */}
                  <div className="mb-6 relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-racing-lime" />
                    </div>
                    <div className="absolute -inset-2 bg-racing-lime/10 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-racing-lime transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Details */}
                  <div className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-racing-cyan rounded-full flex-shrink-0"></div>
                        <span className="text-sm text-gray-400">{detail}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Effect Elements */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-2 h-2 bg-racing-lime rounded-full animate-pulse"></div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative group inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to Experience the Thrill?
              </h3>
              <p className="text-gray-300 mb-6">
                Join thousands of satisfied customers and book your racing session today!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold rounded-xl shadow-lg hover:shadow-racing-lime/25 transition-all duration-300"
                >
                  {t.cta}
                </motion.button>
                
                <div className="flex items-center gap-2 text-gray-400">
                  <div className="w-px h-6 bg-gray-600 hidden sm:block"></div>
                  <span className="text-sm">{t.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-racing-lime to-transparent opacity-30"></div>
    </section>
  );
}