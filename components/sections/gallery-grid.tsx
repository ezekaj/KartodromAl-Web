'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

interface GalleryGridProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Galeria',
    subtitle: 'Momente nga Pista',
    categories: ['Të Gjitha', 'Pista', 'Kartat', 'Garat', 'Eventi'],
    viewAll: 'Shiko të Gjitha Fotot'
  },
  en: {
    title: 'Gallery', 
    subtitle: 'Moments from the Track',
    categories: ['All', 'Track', 'Karts', 'Races', 'Events'],
    viewAll: 'View All Photos'
  }
};

const galleryImages = [
  { id: 1, category: 'track', title: 'Aerial Track View', size: 'large' },
  { id: 2, category: 'karts', title: 'SODI RT8 Fleet' },
  { id: 3, category: 'races', title: 'Racing Action' },
  { id: 4, category: 'track', title: 'Night Racing' },
  { id: 5, category: 'events', title: 'Group Event', size: 'large' },
  { id: 6, category: 'karts', title: 'Kart Detail' },
  { id: 7, category: 'races', title: 'Finish Line' },
  { id: 8, category: 'track', title: 'Track Corner' }
];

export function GalleryGrid({ lang }: GalleryGridProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = t.categories.map((cat, index) => ({
    name: cat,
    value: index === 0 ? 'all' : ['track', 'karts', 'races', 'events'][index - 1]
  }));

  const filteredImages = selectedCategory === 0 
    ? galleryImages 
    : galleryImages.filter(img => img.category === categories[selectedCategory].value);

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(57, 255, 20, 0.1) 35px,
              rgba(57, 255, 20, 0.1) 70px
            )`
          }} />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">{t.title}</h2>
          <p className="text-xl text-gray-400">{t.subtitle}</p>
          <div className="w-24 h-1 bg-racing-lime mx-auto mt-6" />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(index)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === index
                  ? 'bg-racing-lime text-black shadow-lg shadow-racing-lime/25'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                image.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setSelectedImage(image.id)}
            >
              {/* Image Container */}
              <div className={`relative bg-gradient-to-br from-gray-800 to-gray-900 ${
                image.size === 'large' ? 'h-96' : 'h-64'
              }`}>
                {/* Placeholder for image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ZoomIn className="w-10 h-10 text-white/50" />
                    </div>
                    <p className="text-white/70 font-medium">{image.title}</p>
                    <p className="text-white/40 text-sm mt-1">Click to view</p>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg">{image.title}</h3>
                    <p className="text-racing-lime text-sm">{image.category.toUpperCase()}</p>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-racing-lime/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn className="w-6 h-6 text-racing-lime" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 bg-white/10 text-white font-medium rounded-xl border border-white/20 hover:bg-white/20 transition-all">
            {t.viewAll}
          </button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-4xl w-full">
            <div className="bg-gray-800 rounded-2xl aspect-video flex items-center justify-center">
              <p className="text-white/50">Image #{selectedImage}</p>
            </div>
            
            <div className="flex justify-center gap-4 mt-6">
              <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}