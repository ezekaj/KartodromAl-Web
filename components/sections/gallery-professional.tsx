'use client';

import { motion } from 'framer-motion';
import { Camera, Play, Expand, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface GalleryProfessionalProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Galeria Jonë',
    subtitle: 'Shiko eksperiencën e paharrueshme të kartingut në Kartodrom Albania',
    viewAll: 'Shiko të gjitha',
    playVideo: 'Luaj Video',
    expand: 'Zgjero Imazhin',
    categories: {
      track: 'Pista',
      karts: 'Kartat',
      events: 'Ngjarjet',
      night: 'Natën'
    }
  },
  en: {
    title: 'Our Gallery',
    subtitle: 'Witness the unforgettable go-karting experience at Kartodrom Albania',
    viewAll: 'View All',
    playVideo: 'Play Video',
    expand: 'Expand Image',
    categories: {
      track: 'Track',
      karts: 'Karts',
      events: 'Events',
      night: 'Night'
    }
  }
};

// Mock gallery data - in real app, this would come from CMS or API
const galleryItems = [
  {
    id: 1,
    type: 'image',
    src: '/images/gallery/track-aerial.jpg',
    alt: 'Aerial view of the professional 550m track',
    category: 'track',
    featured: true
  },
  {
    id: 2,
    type: 'video',
    src: '/videos/kart-racing.mp4',
    thumbnail: '/images/gallery/kart-action.jpg',
    alt: 'High-speed kart racing action',
    category: 'karts',
    featured: false
  },
  {
    id: 3,
    type: 'image',
    src: '/images/gallery/night-racing.jpg',
    alt: 'LED-lit night racing experience',
    category: 'night',
    featured: true
  },
  {
    id: 4,
    type: 'image',
    src: '/images/gallery/group-event.jpg',
    alt: 'Group karting event',
    category: 'events',
    featured: false
  },
  {
    id: 5,
    type: 'image',
    src: '/images/gallery/sodi-karts.jpg',
    alt: 'Professional SODI RT8 karts',
    category: 'karts',
    featured: false
  },
  {
    id: 6,
    type: 'image',
    src: '/images/gallery/track-turns.jpg',
    alt: 'Professional track with challenging turns',
    category: 'track',
    featured: false
  }
];

export function GalleryProfessional({ lang }: GalleryProfessionalProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  const categories = ['all', 'track', 'karts', 'events', 'night'];

  return (
    <section className="py-20 relative overflow-hidden" id="gallery">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear'
          }}
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(45deg, #DC2626 1px, transparent 1px),
              linear-gradient(-45deg, #FFFFFF 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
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
            <Camera className="w-5 h-5 text-racing-red" />
            <span className="text-racing-red font-bold text-sm tracking-wide">GALLERY</span>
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
            className="text-xl text-gray-400 max-w-3xl mx-auto mb-8"
          >
            {t.subtitle}
          </motion.p>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                  activeCategory === category
                    ? 'bg-racing-red text-white shadow-lg shadow-racing-red/25'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/20'
                }`}
              >
                {category === 'all' ? 'All' : t.categories[category as keyof typeof t.categories]}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${
                item.featured ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              {/* Image/Video Container */}
              <div className="relative aspect-video bg-gray-900">
                {/* Placeholder - In real app, use Next.js Image component */}
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-racing-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Camera className="w-8 h-8 text-racing-red" />
                    </div>
                    <p className="text-gray-400 text-sm">{item.alt}</p>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300" />

                {/* Play button for videos */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-16 h-16 bg-racing-red rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Play className="w-8 h-8 text-black ml-1" />
                    </motion.button>
                  </div>
                )}

                {/* Expand button for images */}
                {item.type === 'image' && (
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-racing-red/20 transition-colors">
                      <Expand className="w-5 h-5 text-white" />
                    </button>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-black/70 backdrop-blur-sm text-racing-red text-sm font-bold rounded-full">
                    {t.categories[item.category as keyof typeof t.categories]}
                  </span>
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>

              {/* Hover Effects */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-racing-red/50 rounded-2xl transition-all duration-300" />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory('all')}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl text-white font-bold hover:border-red-500/50 hover:bg-red-600/20 transition-all"
          >
            {t.viewAll}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-gradient-to-r from-white/5 to-white/0 rounded-2xl border border-white/10">
            <div className="text-center">
              <div className="text-3xl font-black text-racing-red mb-2">500+</div>
              <div className="text-gray-400 text-sm">Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-[#00E5FF] mb-2">50+</div>
              <div className="text-gray-400 text-sm">Videos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-white mb-2">100+</div>
              <div className="text-gray-400 text-sm">Events</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-racing-red mb-2">24/7</div>
              <div className="text-gray-400 text-sm">Updates</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-racing-red/3 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[#00E5FF]/3 rounded-full blur-3xl" />
    </section>
  );
}