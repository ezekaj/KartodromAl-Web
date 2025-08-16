'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight,
  Users,
  Trophy,
  Heart,
  MapPin,
  Calendar,
  ArrowRight
} from 'lucide-react';

interface ProfessionalTestimonialsProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Çfarë Thonë Klientët',
    title: 'Përvojat e Vërteta',
    subtitle: 'të Klientëve Tanë',
    description: 'Lexoni përvojat e mijëra klientëve që kanë zgjedhur Kartodrom Albania për aventurat e tyre të racing-ut.',
    readMore: 'Lexo më shumë',
    showLess: 'Trego më pak',
    previous: 'Mëparshëm',
    next: 'Tjetër',
    viewAll: 'Shiko të gjitha recensionet',
    totalReviews: 'recensione gjithsej',
    averageRating: 'Vlerësimi mesatar',
    testimonials: [
      {
        id: 1,
        name: 'Andi Mehilli',
        location: 'Tiranë, Shqipëri',
        date: 'Shtator 2024',
        rating: 5,
        avatar: 'AM',
        package: 'Pro Experience',
        content: 'Përvojë e pabesueshme! Kartat SODI janë vraiment të shkëlqyera dhe stafi shumë profesional. Kam ardhur këtu për herë të tretë dhe çdo herë është akoma më mirë. Rekomandoj fort për të gjithë dashamirët e shpejtësisë!',
        fullContent: 'Përvojë e pabesueshme! Kartat SODI janë vraiment të shkëlqyera dhe stafi shumë profesional. Kam ardhur këtu për herë të tretë dhe çdo herë është akoma më mirë. Telemetria është një gjë fantastike - të jep të gjitha të dhënat për performancën tënde. Pista 550m është perfekte, me kthesa sfiduese por të sigurta. Rekomandoj fort për të gjithë dashamirët e shpejtësisë!',
        featured: true
      },
      {
        id: 2,
        name: 'Sara Kolgjini',
        location: 'Durrës, Shqipëri',
        date: 'Gusht 2024',
        rating: 5,
        avatar: 'SK',
        package: 'Champion Package',
        content: 'Organizuam një event korporativ për kompaninë dhe ishte perfekte! Stafi na ndihmoi në çdo detaj, kartat ishin në gjendje të shkëlqyer dhe atmosfera ishte fantastike.',
        fullContent: 'Organizuam një event korporativ për kompaninë dhe ishte perfekte! Stafi na ndihmoi në çdo detaj, kartat ishin në gjendje të shkëlqyer dhe atmosfera ishte fantastike. Telemetria na dha mundësi të krahasojmë rezultatet dhe të krijonim konkurrencë të shëndetshme midis kolegëve. Fotografi profesionali ishte bonus i shkëlqyer. Definitivsht do të kthehemi!',
        featured: false
      },
      {
        id: 3,
        name: 'Klevis Dema',
        location: 'Elbasan, Shqipëri',
        date: 'Korrik 2024',
        rating: 5,
        avatar: 'KD',
        package: 'Quick Race',
        content: 'Herën e parë që provoj karting dhe nuk mund të isha më i kënaqur! Instruktori më mësoi të gjitha bazat dhe më ndihmoi të ndjehem i sigurt.',
        fullContent: 'Herën e parë që provoj karting dhe nuk mund të isha më i kënaqur! Instruktori më mësoi të gjitha bazat dhe më ndihmoi të ndjehem i sigurt. Pista është e sigurt por sfiduese në të njëjtën kohë. Kartat janë moderne dhe në gjendje të shkëlqyer. Çmimi është i arsyeshëm për cilësinë që ofrohet. Tashmë jam bërë i dependuar!',
        featured: false
      },
      {
        id: 4,
        name: 'Marjana Tafa',
        location: 'Vlorë, Shqipëri',
        date: 'Qershor 2024',
        rating: 5,
        avatar: 'MT',
        package: 'Group Event',
        content: 'Festuam ditëlindjen e birit tim këtu dhe të gjithë ishin të lumtur! Organizimi ishte i përsosur, stafi i dashur dhe kartat shumë argëtuese.',
        fullContent: 'Festuam ditëlindjen e birit tim këtu dhe të gjithë ishin të lumtur! Organizimi ishte i përsosur, stafi i dashur dhe kartat shumë argëtuese. Fëmijët (dhe të rriturit!) u argëtuan pa masë. Siguria është në nivel të lartë dhe kjo na bëri të ndihemi të qetë. Kupat për fituesit ishin një surprizë e bukur. Faleminderit për një ditë të paharrueshme!',
        featured: true
      },
      {
        id: 5,
        name: 'Erion Brahaj',
        location: 'Shkodër, Shqipëri',
        date: 'Maj 2024',
        rating: 5,
        avatar: 'EB',
        package: 'Pro Experience',
        content: 'Si dikush që ka provuar karting në vende të ndryshme të Europës, mund të them se Kartodrom Albania është në nivelin e tyre. Profesionale në çdo aspekt!',
        fullContent: 'Si dikush që ka provuar karting në vende të ndryshme të Europës, mund të them se Kartodrom Albania është në nivelin e tyre. Profesionale në çdo aspekt! Kartat SODI RT8 janë të njëjta që përdoren në gara ndërkombëtare. Pista ka një design të shkëlqyer me kthesa teknike që të sfidojnë. Stafi është i trajnuar profesionalisht dhe telemetria të jep feedback të detajuar. Meriton çdo lek!',
        featured: false
      },
      {
        id: 6,
        name: 'Jonida Vrioni',
        location: 'Fier, Shqipëri',
        date: 'Prill 2024',
        rating: 5,
        avatar: 'JV',
        package: 'Champion Package',
        content: 'Përvojë e jashtëzakonshme për ditën e grave! Stafi na trajtoi si mbretëresha dhe kartat ishin tepër argëtuese. Do të vij sërish!',
        fullContent: 'Përvojë e jashtëzakonshme për ditën e grave! Stafi na trajtoi si mbretëresha dhe kartat ishin tepër argëtuese. Coaching-u personal ishte i shkëlqyer - mësova teknika që nuk i dija. Fotoshoot-i profesional na dha foto të bukura për kujtim. Atmosfera ishte fantastike dhe u ndijmë vërtet të mirëpritura. Do të vij sërish dhe do ta rekomandoj te shoqet!',
        featured: false
      }
    ],
    stats: {
      totalCustomers: '50,000+',
      averageRating: '4.9',
      totalReviews: '2,847',
      returnRate: '78%'
    }
  },
  en: {
    badge: 'What Customers Say',
    title: 'Real Experiences',
    subtitle: 'from Our Customers',
    description: 'Read the experiences of thousands of customers who have chosen Kartodrom Albania for their racing adventures.',
    readMore: 'Read more',
    showLess: 'Show less',
    previous: 'Previous',
    next: 'Next',
    viewAll: 'View all reviews',
    totalReviews: 'total reviews',
    averageRating: 'Average rating',
    testimonials: [
      {
        id: 1,
        name: 'Andi Mehilli',
        location: 'Tirana, Albania',
        date: 'September 2024',
        rating: 5,
        avatar: 'AM',
        package: 'Pro Experience',
        content: 'Incredible experience! The SODI karts are truly excellent and the staff very professional. I\'ve been here three times and each time it gets even better. Highly recommend for all speed enthusiasts!',
        fullContent: 'Incredible experience! The SODI karts are truly excellent and the staff very professional. I\'ve been here three times and each time it gets even better. The telemetry is amazing - gives you all the data about your performance. The 550m track is perfect, with challenging but safe turns. Highly recommend for all speed enthusiasts!',
        featured: true
      },
      {
        id: 2,
        name: 'Sara Kolgjini',
        location: 'Durres, Albania',
        date: 'August 2024',
        rating: 5,
        avatar: 'SK',
        package: 'Champion Package',
        content: 'We organized a corporate event for our company and it was perfect! The staff helped us with every detail, the karts were in excellent condition and the atmosphere was fantastic.',
        fullContent: 'We organized a corporate event for our company and it was perfect! The staff helped us with every detail, the karts were in excellent condition and the atmosphere was fantastic. The telemetry gave us the opportunity to compare results and create healthy competition among colleagues. Professional photography was an excellent bonus. We will definitely be back!',
        featured: false
      },
      {
        id: 3,
        name: 'Klevis Dema',
        location: 'Elbasan, Albania',
        date: 'July 2024',
        rating: 5,
        avatar: 'KD',
        package: 'Quick Race',
        content: 'First time trying karting and I couldn\'t be happier! The instructor taught me all the basics and helped me feel confident.',
        fullContent: 'First time trying karting and I couldn\'t be happier! The instructor taught me all the basics and helped me feel confident. The track is safe but challenging at the same time. The karts are modern and in excellent condition. The price is reasonable for the quality offered. Now I\'m addicted!',
        featured: false
      },
      {
        id: 4,
        name: 'Marjana Tafa',
        location: 'Vlore, Albania',
        date: 'June 2024',
        rating: 5,
        avatar: 'MT',
        package: 'Group Event',
        content: 'We celebrated my son\'s birthday here and everyone was happy! The organization was perfect, the staff lovely and the karts very entertaining.',
        fullContent: 'We celebrated my son\'s birthday here and everyone was happy! The organization was perfect, the staff lovely and the karts very entertaining. The children (and adults!) had a blast. Safety is at a high level and this made us feel at ease. The trophies for winners were a nice surprise. Thank you for an unforgettable day!',
        featured: true
      },
      {
        id: 5,
        name: 'Erion Brahaj',
        location: 'Shkoder, Albania',
        date: 'May 2024',
        rating: 5,
        avatar: 'EB',
        package: 'Pro Experience',
        content: 'As someone who has tried karting in different European countries, I can say that Kartodrom Albania is at their level. Professional in every aspect!',
        fullContent: 'As someone who has tried karting in different European countries, I can say that Kartodrom Albania is at their level. Professional in every aspect! The SODI RT8 karts are the same ones used in international races. The track has an excellent design with technical turns that challenge you. The staff is professionally trained and the telemetry gives you detailed feedback. Worth every penny!',
        featured: false
      },
      {
        id: 6,
        name: 'Jonida Vrioni',
        location: 'Fier, Albania',
        date: 'April 2024',
        rating: 5,
        avatar: 'JV',
        package: 'Champion Package',
        content: 'Extraordinary experience for women\'s day! The staff treated us like queens and the karts were so much fun. Will come again!',
        fullContent: 'Extraordinary experience for women\'s day! The staff treated us like queens and the karts were so much fun. The personal coaching was excellent - I learned techniques I didn\'t know. The professional photoshoot gave us beautiful photos for memories. The atmosphere was fantastic and we felt truly welcome. Will come again and recommend to friends!',
        featured: false
      }
    ],
    stats: {
      totalCustomers: '50,000+',
      averageRating: '4.9',
      totalReviews: '2,847',
      returnRate: '78%'
    }
  }
};

export function ProfessionalTestimonials({ lang }: ProfessionalTestimonialsProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(t.testimonials.length / 2));
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, t.testimonials.length]);

  const nextSlide = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(t.testimonials.length / 2));
  };

  const prevSlide = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + Math.ceil(t.testimonials.length / 2)) % Math.ceil(t.testimonials.length / 2));
  };

  const toggleExpanded = (id: number) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCards(newExpanded);
  };

  // Get current testimonials (2 at a time)
  const currentTestimonials = t.testimonials.slice(currentIndex * 2, (currentIndex + 1) * 2);

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-racing-lime/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-32 right-16 w-80 h-80 bg-racing-cyan/5 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        
        {/* Quote pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 100px, rgba(57, 255, 20, 0.1) 100px, rgba(57, 255, 20, 0.1) 102px)`
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-racing-lime/10 to-racing-cyan/10 border border-racing-lime/20 rounded-full">
              <Heart className="w-5 h-5 text-racing-lime mr-2" />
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
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8"
          >
            {t.description}
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
          >
            {Object.entries(t.stats).map(([key, value], index) => (
              <div key={key} className="text-center">
                <div className="text-2xl md:text-3xl font-black text-racing-lime mb-1">{value}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">
                  {key === 'totalCustomers' && 'Customers'}
                  {key === 'averageRating' && 'Rating'}
                  {key === 'totalReviews' && 'Reviews'}
                  {key === 'returnRate' && 'Return Rate'}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials Slider */}
        <div className="relative mb-16">
          
          {/* Navigation buttons */}
          <div className="absolute top-1/2 transform -translate-y-1/2 -left-4 z-10">
            <button
              onClick={prevSlide}
              className="p-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl text-white hover:bg-black/90 hover:border-racing-lime/30 transition-all duration-300 group"
            >
              <ChevronLeft className="w-6 h-6 group-hover:text-racing-lime transition-colors" />
            </button>
          </div>

          <div className="absolute top-1/2 transform -translate-y-1/2 -right-4 z-10">
            <button
              onClick={nextSlide}
              className="p-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl text-white hover:bg-black/90 hover:border-racing-lime/30 transition-all duration-300 group"
            >
              <ChevronRight className="w-6 h-6 group-hover:text-racing-lime transition-colors" />
            </button>
          </div>

          {/* Testimonials Container */}
          <div className="overflow-hidden rounded-3xl">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-8"
            >
              {currentTestimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`group relative ${testimonial.featured ? 'md:row-span-1' : ''}`}
                >
                  {/* Background glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                  
                  {/* Card */}
                  <div className="relative bg-black/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-full hover:bg-black/95 transition-all duration-300 group-hover:border-racing-lime/30">
                    
                    {/* Featured badge */}
                    {testimonial.featured && (
                      <div className="absolute -top-3 -right-3 z-10">
                        <div className="w-12 h-12 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-full flex items-center justify-center">
                          <Trophy className="w-6 h-6 text-black" />
                        </div>
                      </div>
                    )}

                    {/* Quote icon */}
                    <div className="absolute top-6 right-6 opacity-20">
                      <Quote className="w-8 h-8 text-racing-lime" />
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-racing-lime fill-current" />
                      ))}
                    </div>

                    {/* Package badge */}
                    <div className="inline-block px-3 py-1 bg-racing-lime/10 border border-racing-lime/20 rounded-full text-racing-lime text-xs font-medium mb-6">
                      {testimonial.package}
                    </div>

                    {/* Content */}
                    <div className="mb-6">
                      <p className="text-gray-300 leading-relaxed">
                        {expandedCards.has(testimonial.id) ? testimonial.fullContent : testimonial.content}
                      </p>
                      
                      {testimonial.fullContent !== testimonial.content && (
                        <button
                          onClick={() => toggleExpanded(testimonial.id)}
                          className="inline-flex items-center gap-2 mt-3 text-racing-lime hover:text-racing-cyan text-sm font-medium transition-colors"
                        >
                          {expandedCards.has(testimonial.id) ? t.showLess : t.readMore}
                          <ArrowRight className={`w-4 h-4 transition-transform ${expandedCards.has(testimonial.id) ? 'rotate-90' : ''}`} />
                        </button>
                      )}
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                      {/* Avatar */}
                      <div className="w-12 h-12 bg-gradient-to-br from-racing-lime/20 to-racing-cyan/20 rounded-2xl flex items-center justify-center font-bold text-racing-lime">
                        {testimonial.avatar}
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <div className="font-semibold text-white group-hover:text-racing-lime transition-colors">
                          {testimonial.name}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <MapPin className="w-3 h-3" />
                          <span>{testimonial.location}</span>
                          <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                          <Calendar className="w-3 h-3" />
                          <span>{testimonial.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Pagination dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {Array.from({ length: Math.ceil(t.testimonials.length / 2) }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setAutoPlay(false);
                  setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-racing-lime shadow-lg shadow-racing-lime/25'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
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
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-12 max-w-4xl">
              
              <div className="mb-8">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Create Your Own Story?
                </h3>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Join thousands of satisfied customers and experience the thrill of professional racing
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold text-lg rounded-xl shadow-lg hover:shadow-racing-lime/25 transition-all duration-300 flex items-center gap-2"
                >
                  <Trophy className="w-5 h-5" />
                  Book Your Experience
                </motion.button>
                
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-px h-8 bg-gray-600 hidden sm:block"></div>
                  <div className="text-center sm:text-left">
                    <div className="flex items-center gap-2 text-racing-lime font-semibold">
                      <Users className="w-4 h-4" />
                      <span>{t.stats.totalCustomers} Happy Customers</span>
                    </div>
                    <div className="text-sm">★ {t.stats.averageRating} Average Rating</div>
                  </div>
                </div>
              </div>

              {/* Additional social proof */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-racing-lime" />
                    <span>{t.stats.totalReviews} {t.totalReviews}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-racing-red" />
                    <span>{t.stats.returnRate} return rate</span>
                  </div>
                  <button className="flex items-center gap-2 hover:text-racing-lime transition-colors">
                    <Quote className="w-4 h-4" />
                    <span>{t.viewAll}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}