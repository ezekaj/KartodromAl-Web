'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Calendar, 
  Users, 
  Trophy, 
  Target, 
  CheckCircle2, 
  ArrowRight,
  Star,
  Shield,
  Award,
  Clock
} from 'lucide-react';
import { KartodromTrackBackground, GridRoadBackground } from '@/components/backgrounds/racing-backgrounds';

interface AboutProfessionalProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'RRETH NESH',
    title: 'Kartodrom Albania',
    subtitle: 'Lideri i Kartingut në Shqipëri',
    description: 'Që nga viti 2011, Kartodrom Albania ka qenë destinacioni kryesor për të gjithë dashamirët e kartingut në Tiranë dhe gjithë Shqipërinë. Me më shumë se 13 vite eksperiencë, kemi krijuar mijëra kujtime të paharrueshme.',
    mission: 'Misioni Ynë',
    missionText: 'Të ofrojmë eksperiencën më të sigurt, më argëtuese dhe më profesionale të kartingut në Shqipëri, duke promovuar sportin e motorizmit dhe duke krijuar një komunitet të dashuruesve të shpejtësisë.',
    stats: [
      {
        number: '13+',
        label: 'Vite Eksperiencë',
        icon: Calendar
      },
      {
        number: '50,000+',
        label: 'Klientë të Kënaqur',
        icon: Users
      },
      {
        number: '1000+',
        label: 'Ngjarje të Organizuara',
        icon: Trophy
      },
      {
        number: '99.8%',
        label: 'Rekord Sigurie',
        icon: Shield
      }
    ],
    values: [
      {
        title: 'Siguria e Lartë',
        description: 'Siguria është prioriteti ynë numër një. Të gjithë pajisjet tona janë të certifikuara dhe stafi është i trajnuar profesionalisht.',
        icon: Shield
      },
      {
        title: 'Cilësia Premium',
        description: 'Kartat tona SODI RT8 270cc dhe pista profesionale 550m ofrojnë eksperiencën më të mirë të mundshme.',
        icon: Star
      },
      {
        title: 'Shërbimi Profesional',
        description: 'Ekipi ynë i ekspertëve është gjithmonë gati të ju ndihmojë dhe të sigurohet që të keni eksperiencën më të mirë.',
        icon: Award
      }
    ],
    cta: {
      title: 'Gati për të përjetuar emocionin?',
      subtitle: 'Bashkohuni me mijëra të tjerë që kanë zgjedhur Kartodrom Albania',
      button: 'REZERVO TANI'
    }
  },
  en: {
    badge: 'ABOUT US',
    title: 'Kartodrom Albania',
    subtitle: 'Leading Go-Karting in Albania',
    description: 'Since 2011, Kartodrom Albania has been the premier destination for all go-karting enthusiasts in Tirana and throughout Albania. With over 13 years of experience, we have created thousands of unforgettable memories.',
    mission: 'Our Mission',
    missionText: 'To provide the safest, most enjoyable and professional go-karting experience in Albania, promoting motorsport and creating a community of speed enthusiasts.',
    stats: [
      {
        number: '13+',
        label: 'Years Experience',
        icon: Calendar
      },
      {
        number: '50,000+',
        label: 'Happy Customers',
        icon: Users
      },
      {
        number: '1000+',
        label: 'Events Organized',
        icon: Trophy
      },
      {
        number: '99.8%',
        label: 'Safety Record',
        icon: Shield
      }
    ],
    values: [
      {
        title: 'High Safety',
        description: 'Safety is our number one priority. All our equipment is certified and staff is professionally trained.',
        icon: Shield
      },
      {
        title: 'Premium Quality',
        description: 'Our SODI RT8 270cc karts and professional 550m track offer the best possible experience.',
        icon: Star
      },
      {
        title: 'Professional Service',
        description: 'Our team of experts is always ready to help and ensure you have the best experience.',
        icon: Award
      }
    ],
    cta: {
      title: 'Ready to experience the thrill?',
      subtitle: 'Join thousands of others who have chosen Kartodrom Albania',
      button: 'BOOK NOW'
    }
  }
};

export function AboutProfessional({ lang }: AboutProfessionalProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="py-20 relative overflow-hidden" id="about">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-gray-900" />
      
      {/* Racing Background Animations */}
      <KartodromTrackBackground />
      <GridRoadBackground />
      
      {/* Animated Pattern */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{ 
            duration: 30,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(30deg, #DC2626 1px, transparent 1px),
              linear-gradient(150deg, #FFFFFF 1px, transparent 1px)
            `,
            backgroundSize: '120px 120px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-racing-red/10 backdrop-blur-sm border border-racing-red/30 rounded-full mb-6"
          >
            <Clock className="w-5 h-5 text-racing-red" />
            <span className="text-racing-red font-bold text-sm tracking-wide">{t.badge}</span>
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
            className="text-2xl text-racing-red font-bold mb-6"
          >
            {t.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {t.stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group text-center p-8 bg-gradient-to-br from-white/5 to-white/0 rounded-3xl border border-white/10 hover:border-racing-red/30 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-racing-red/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-racing-red/30 transition-all duration-300">
                  <Icon className="w-8 h-8 text-racing-red" />
                </div>
                <div className="text-4xl font-black text-white mb-2 group-hover:text-racing-red transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mission & Values */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">{t.mission}</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                {t.missionText}
              </p>
            </div>

            {/* Mission visual element */}
            <div className="relative p-6 bg-gradient-to-r from-racing-red/10 to-white/10 rounded-2xl border border-racing-red/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-racing-red rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-black" />
                </div>
                <div>
                  <div className="text-white font-bold">Our Goal</div>
                  <div className="text-gray-400 text-sm">Creating memorable experiences since 2011</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {t.values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="group flex items-start gap-4 p-6 bg-gradient-to-r from-white/5 to-white/0 rounded-2xl border border-white/10 hover:border-racing-red/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-racing-red/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-racing-red/30 transition-all duration-300">
                    <Icon className="w-6 h-6 text-racing-red" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-racing-red transition-colors">
                      {value.title}
                    </h4>
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-racing-red/10 via-white/5 to-racing-red/10 rounded-3xl p-12 border border-racing-red/20"
        >
          <h3 className="text-4xl font-bold text-white mb-4">{t.cta.title}</h3>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">{t.cta.subtitle}</p>
          
          <Link href={`/${lang}/booking`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center gap-3 px-10 py-5 bg-racing-red text-black font-black text-lg rounded-xl hover:bg-racing-red/90 transition-all shadow-lg shadow-racing-red/25"
            >
              {t.cta.button}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>

          {/* Trust badges */}
          <div className="flex justify-center items-center gap-8 mt-8 pt-8 border-t border-white/10">
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle2 className="w-5 h-5 text-racing-red" />
              <span className="text-sm">13+ Years Trusted</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle2 className="w-5 h-5 text-racing-red" />
              <span className="text-sm">50,000+ Happy Customers</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle2 className="w-5 h-5 text-racing-red" />
              <span className="text-sm">99.8% Safety Record</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-racing-red/3 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-white/3 rounded-full blur-3xl" />
    </section>
  );
}