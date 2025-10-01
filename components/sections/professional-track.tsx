'use client';

import { motion } from 'framer-motion';
import { 
  MapPin, 
  Timer, 
  Gauge, 
  Users,
  Shield,
  Trophy,
  Zap,
  Camera,
  Headphones,
  Settings,
  ArrowRight,
  Play,
  CheckCircle
} from 'lucide-react';

interface ProfessionalTrackProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Pista & Shërbimet',
    title: 'Përvojë Racing',
    subtitle: 'Profesionale',
    description: 'Pista jonë 550m është projektuar nga specialistë ndërkombëtarë për të ofruar përvojën më të mirë të mundshme të racing-ut. Çdo detaj është menduar për sigurinë dhe argëtimin maksimal.',
    trackSpecs: {
      title: 'Specifikimet e Pistës',
      length: '550 metra',
      width: '8-12 metra',
      turns: '14 kthesa teknike',
      surface: 'Asfalt i specializuar',
      features: [
        'Sistem drenazhi i avancuar',
        'Ndriçim LED i plotë',
        'Pengesa sigurie FIA',
        'Zona pit profesionale'
      ]
    },
    karts: {
      title: 'Karta SODI RT8 270cc',
      subtitle: 'Importuar direkt nga Franca',
      specs: [
        { label: 'Motor', value: '270cc Honda' },
        { label: 'Fuqi', value: '9 HP' },
        { label: 'Shpejtësi Max', value: '65 km/h' },
        { label: 'Peshë', value: '145 kg' },
        { label: 'Transmission', value: 'Automatik' },
        { label: 'Frenave', value: 'Hidraulike' }
      ],
      features: [
        'Sistem sigurie i integruar',
        'Ndal automatik në rast aksidenti',
        'Rregullim i shpejtësisë për nivele të ndryshme',
        'Monitorim telemetrik në kohë reale'
      ]
    },
    services: {
      title: 'Shërbimet Tona',
      list: [
        {
          title: 'Racing Individual',
          description: 'Sesione individuale racing për të gjitha nivelet',
          features: ['10-20 min sesione', 'Telemetri i detajuar', 'Fotografi falas', 'Çertifikatë pjesëmarrjeje'],
          price: 'Nga 1000 Lekë'
        },
        {
          title: 'Gara Grupi',
          description: 'Gara të organizuara për grupe dhe familje',
          features: ['Deri në 12 pjesëmarrës', 'Sistem rezultatesh', 'Kupë për fituesit', 'Animacion profesional'],
          price: 'Nga 8000 Lekë'
        },
        {
          title: 'Evente Korporative',
          description: 'Team building dhe evente biznesi',
          features: ['Paketë të personalizuara', 'Catering service', 'Prezantim ceremonie', 'Fotografë profesional'],
          price: 'Çmim i personalizuar'
        },
        {
          title: 'Kurse Racing',
          description: 'Trajnim profesional për të gjitha moshat',
          features: ['Instruktor i certifikuar', 'Teknikë të avancuara', 'Analiza video', 'Çertifikatë aftësish'],
          price: 'Nga 15000 Lekë'
        }
      ]
    },
    safety: {
      title: 'Siguria - Prioriteti Ynë',
      features: [
        'Helmetat FIA të certifikuara',
        'Kombinatore sigurie për të gjitha madhësitë',
        'Ambulancë në vend gjatë gjithë kohës',
        'Staff i trajnuar në First Aid',
        'Sistema të avancuara monitorimi',
        'Protokolle sigurie ndërkombëtare'
      ]
    }
  },
  en: {
    badge: 'Track & Services',
    title: 'Professional Racing',
    subtitle: 'Experience',
    description: 'Our 550m track is designed by international specialists to provide the best possible racing experience. Every detail is considered for maximum safety and entertainment.',
    trackSpecs: {
      title: 'Track Specifications',
      length: '550 meters',
      width: '8-12 meters',
      turns: '14 technical turns',
      surface: 'Specialized asphalt',
      features: [
        'Advanced drainage system',
        'Full LED lighting',
        'FIA safety barriers',
        'Professional pit area'
      ]
    },
    karts: {
      title: 'SODI RT8 270cc Karts',
      subtitle: 'Imported directly from France',
      specs: [
        { label: 'Engine', value: '270cc Honda' },
        { label: 'Power', value: '9 HP' },
        { label: 'Max Speed', value: '65 km/h' },
        { label: 'Weight', value: '145 kg' },
        { label: 'Transmission', value: 'Automatic' },
        { label: 'Brakes', value: 'Hydraulic' }
      ],
      features: [
        'Integrated safety system',
        'Automatic stop in case of accident',
        'Speed adjustment for different levels',
        'Real-time telemetry monitoring'
      ]
    },
    services: {
      title: 'Our Services',
      list: [
        {
          title: 'Individual Racing',
          description: 'Individual racing sessions for all levels',
          features: ['10-20 min sessions', 'Detailed telemetry', 'Free photography', 'Participation certificate'],
          price: 'From 1000 Lekë'
        },
        {
          title: 'Group Races',
          description: 'Organized races for groups and families',
          features: ['Up to 12 participants', 'Results system', 'Winner trophies', 'Professional animation'],
          price: 'From 8000 Lekë'
        },
        {
          title: 'Corporate Events',
          description: 'Team building and business events',
          features: ['Customized packages', 'Catering service', 'Ceremony presentation', 'Professional photographers'],
          price: 'Custom pricing'
        },
        {
          title: 'Racing Courses',
          description: 'Professional training for all ages',
          features: ['Certified instructor', 'Advanced techniques', 'Video analysis', 'Skills certificate'],
          price: 'From 15000 Lekë'
        }
      ]
    },
    safety: {
      title: 'Safety - Our Priority',
      features: [
        'FIA certified helmets',
        'Safety suits for all sizes',
        'On-site ambulance at all times',
        'First Aid trained staff',
        'Advanced monitoring systems',
        'International safety protocols'
      ]
    }
  }
};

export function ProfessionalTrack({ lang }: ProfessionalTrackProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section id="track" className="relative py-24 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated track lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-racing-lime/50 to-transparent animate-race-line"></div>
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-racing-cyan/50 to-transparent animate-race-line animation-delay-1000"></div>
          <div className="absolute bottom-1/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-racing-orange/50 to-transparent animate-race-line animation-delay-2000"></div>
        </div>
        
        {/* Glowing orbs */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-racing-lime/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-32 left-16 w-80 h-80 bg-racing-cyan/5 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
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
              <MapPin className="w-5 h-5 text-racing-lime mr-2" />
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

        {/* Track Specifications & Kart Info */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          
          {/* Track Specs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-20 group-hover:opacity-25 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20 rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-racing-lime" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-6">{t.trackSpecs.title}</h3>
              
              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-2xl font-bold text-racing-lime">{t.trackSpecs.length}</div>
                  <div className="text-xs text-gray-400">Length</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-2xl font-bold text-racing-cyan">{t.trackSpecs.turns}</div>
                  <div className="text-xs text-gray-400">Turns</div>
                </div>
              </div>

              <div className="space-y-4">
                {t.trackSpecs.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-racing-lime flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Kart Specifications */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-cyan to-racing-lime rounded-3xl blur opacity-20 group-hover:opacity-25 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-racing-cyan/20 to-racing-lime/20 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-racing-cyan" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{t.karts.title}</h3>
              <p className="text-racing-cyan font-medium mb-6">{t.karts.subtitle}</p>
              
              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {t.karts.specs.map((spec, index) => (
                  <div key={index} className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="text-xs text-gray-400 mb-1">{spec.label}</div>
                    <div className="text-sm font-semibold text-white">{spec.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {t.karts.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-racing-cyan rounded-full flex-shrink-0"></div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.services.title}</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.services.list.map((service, index) => {
              const serviceIcons = [Timer, Users, Trophy, Settings];
              const IconComponent = serviceIcons[index];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                  <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 h-full hover:bg-black/90 transition-all duration-300 group-hover:border-racing-lime/30">
                    
                    {/* Icon */}
                    <div className="w-14 h-14 bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-7 h-7 text-racing-lime" />
                    </div>

                    {/* Content */}
                    <h4 className="text-lg font-bold text-white mb-3 group-hover:text-racing-lime transition-colors duration-300">
                      {service.title}
                    </h4>

                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-racing-cyan rounded-full flex-shrink-0"></div>
                          <span className="text-xs text-gray-400">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="text-racing-lime font-bold">{service.price}</span>
                        <ArrowRight className="w-4 h-4 text-racing-lime opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Safety Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative group inline-block max-w-4xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-12">
              
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <Shield className="w-10 h-10 text-racing-lime" />
              </div>

              <h3 className="text-3xl font-bold text-white mb-8">{t.safety.title}</h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {t.safety.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10"
                  >
                    <CheckCircle className="w-5 h-5 text-racing-lime flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-lg text-gray-300 mb-6">
                  Your safety is our top priority. We follow international safety standards and maintain our equipment to the highest level.
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold rounded-xl shadow-lg hover:shadow-racing-lime/25 transition-all duration-300 flex items-center gap-2 mx-auto"
                >
                  <Play className="w-5 h-5" />
                  Watch Safety Video
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}