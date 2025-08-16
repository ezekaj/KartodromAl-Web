'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { 
  Trophy, 
  Users, 
  MapPin, 
  Clock,
  Award,
  Star,
  Target,
  Zap,
  Shield,
  Calendar
} from 'lucide-react';

interface ProfessionalAboutProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Rreth Nesh',
    title: 'Lideri i Kartingut',
    subtitle: 'në Shqipëri',
    description: 'Që nga viti 2011, Kartodrom Albania ka qenë pioniere në industrinë e kartingut në Shqipëri. Me mbi 50,000 klientë të lumtur dhe mijëra kilometra të kaluara në pistë, ne kemi ndërtuar reputacionin më të mirë në vend.',
    story: {
      title: 'Historia Jonë',
      content: 'Filluar si një ëndërr për të sjellë kulturën e motorsportit në Shqipëri, Kartodrom Albania sot është destinacioni kryesor për dashamirët e shpejtësisë dhe adrenalins. Me teknologji të avancuar dhe standardet më të larta të sigurisë, ne ofrojmë përvojë autentike racing-u.',
      achievements: [
        'Pista më e gjatë në Shqipëri - 550m',
        'Karta SODI RT8 270cc të importuara nga Franca',
        'Sistem telemetrik për monitorimin e performancës',
        'Staff i trajnuar dhe i certifikuar ndërkombëtarisht'
      ]
    },
    stats: {
      years: { value: 13, label: 'Vite Përvojë', suffix: '+' },
      customers: { value: 50000, label: 'Klientë të Lumtur', suffix: '+' },
      laps: { value: 2500000, label: 'Kilometra të Përshkuara', suffix: '+' },
      rating: { value: 4.9, label: 'Vlerësim Mesatar', suffix: '★' },
      events: { value: 5000, label: 'Evente të Organizuara', suffix: '+' },
      safety: { value: 100, label: 'Rekord Sigurie', suffix: '%' }
    },
    mission: {
      title: 'Misioni Ynë',
      content: 'Të ofrojmë përvojën më të mirë të mundshme të motorsportit në Shqipëri, duke kombinuar teknologjinë e avancuar me shërbimin profesional dhe sigurinë maksimale.',
      values: [
        { title: 'Siguria', description: 'Prioriteti ynë numër një është siguria e çdo klienti' },
        { title: 'Cilësia', description: 'Përdorim vetëm pajisje dhe teknologji të nivelit më të lartë' },
        { title: 'Përvojë', description: 'Çdo detaj është planifikuar për një përvojë të paharrueshme' },
        { title: 'Profesionalizmi', description: 'Ekipi ynë është i trajnuar dhe i gatshëm të ju ndihmojë' }
      ]
    }
  },
  en: {
    badge: 'About Us',
    title: 'Go-Karting Leader',
    subtitle: 'in Albania',
    description: 'Since 2011, Kartodrom Albania has been a pioneer in Albania\'s go-karting industry. With over 50,000 happy customers and thousands of kilometers covered on track, we have built the best reputation in the country.',
    story: {
      title: 'Our Story',
      content: 'Started as a dream to bring motorsport culture to Albania, Kartodrom Albania today is the premier destination for speed and adrenaline enthusiasts. With advanced technology and highest safety standards, we offer authentic racing experience.',
      achievements: [
        'Longest track in Albania - 550m',
        'SODI RT8 270cc karts imported from France',
        'Telemetry system for performance monitoring',
        'Internationally trained and certified staff'
      ]
    },
    stats: {
      years: { value: 13, label: 'Years Experience', suffix: '+' },
      customers: { value: 50000, label: 'Happy Customers', suffix: '+' },
      laps: { value: 2500000, label: 'Kilometers Covered', suffix: '+' },
      rating: { value: 4.9, label: 'Average Rating', suffix: '★' },
      events: { value: 5000, label: 'Events Organized', suffix: '+' },
      safety: { value: 100, label: 'Safety Record', suffix: '%' }
    },
    mission: {
      title: 'Our Mission',
      content: 'To provide the best possible motorsport experience in Albania, combining advanced technology with professional service and maximum safety.',
      values: [
        { title: 'Safety', description: 'Our number one priority is the safety of every customer' },
        { title: 'Quality', description: 'We use only the highest level equipment and technology' },
        { title: 'Experience', description: 'Every detail is planned for an unforgettable experience' },
        { title: 'Professionalism', description: 'Our team is trained and ready to help you' }
      ]
    }
  }
};

// Counter animation component
function Counter({ end, duration = 2000, suffix = '', decimals = 0 }: { 
  end: number; 
  duration?: number; 
  suffix?: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(countRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(end * easeOutQuart);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, end, duration]);

  return (
    <span ref={countRef}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}{suffix}
    </span>
  );
}

export function ProfessionalAbout({ lang }: ProfessionalAboutProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated background gradients */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-racing-lime/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-racing-cyan/5 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(57, 255, 20, 0.5) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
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
              <Trophy className="w-5 h-5 text-racing-lime mr-2" />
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

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20"
        >
          {Object.entries(t.stats).map(([key, stat], index) => (
            <div key={key} className="group relative">
              {/* Card Background Glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
              
              {/* Card */}
              <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:bg-black/90 transition-all duration-300 group-hover:border-racing-lime/30">
                <div className="text-3xl lg:text-4xl font-black text-racing-lime mb-2">
                  {key === 'rating' ? (
                    <Counter end={stat.value} decimals={1} suffix={stat.suffix} />
                  ) : (
                    <Counter end={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Story & Mission Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          
          {/* Our Story */}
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
                <Calendar className="w-8 h-8 text-racing-lime" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-6">{t.story.title}</h3>
              
              <p className="text-gray-300 leading-relaxed mb-8">
                {t.story.content}
              </p>

              <div className="space-y-4">
                {t.story.achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-racing-cyan rounded-full flex-shrink-0"></div>
                    <span className="text-gray-400 text-sm">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mission & Values */}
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
                <Target className="w-8 h-8 text-racing-cyan" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-6">{t.mission.title}</h3>
              
              <p className="text-gray-300 leading-relaxed mb-8">
                {t.mission.content}
              </p>

              <div className="space-y-6">
                {t.mission.values.map((value, index) => {
                  const icons = [Shield, Award, Star, Users];
                  const IconComponent = icons[index];
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex gap-4"
                    >
                      <div className="w-10 h-10 bg-racing-cyan/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-racing-cyan" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold mb-1">{value.title}</h4>
                        <p className="text-gray-400 text-sm">{value.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative group inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-12">
              
              <div className="mb-8">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Join Our Family?
                </h3>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Experience why over 50,000 customers trust us for their racing adventures
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold text-lg rounded-xl shadow-lg hover:shadow-racing-lime/25 transition-all duration-300 flex items-center gap-2"
                >
                  <Zap className="w-5 h-5" />
                  Book Your Experience
                </motion.button>
                
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-px h-8 bg-gray-600 hidden sm:block"></div>
                  <div className="text-center sm:text-left">
                    <div className="flex items-center gap-2 text-racing-lime font-semibold">
                      <Clock className="w-4 h-4" />
                      <span>Open Daily</span>
                    </div>
                    <div className="text-sm">09:00 - 22:00</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}