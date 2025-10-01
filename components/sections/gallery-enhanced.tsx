'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  ZoomIn,
  Download,
  Share2,
  Heart,
  Eye
} from 'lucide-react';
import Image from 'next/image';

interface GalleryEnhancedProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Galeria Jonë',
    subtitle: 'Shiko momentet më të mira nga Kartodrom Albania',
    categories: {
      all: 'Të Gjitha',
      track: 'Pista',
      karts: 'Kartat',
      racing: 'Garat',
      events: 'Eventet',
      facilities: 'Objekti'
    },
    viewsCount: 'shikime',
    likesCount: 'pëlqime'
  },
  en: {
    title: 'Our Gallery',
    subtitle: 'See the best moments from Kartodrom Albania',
    categories: {
      all: 'All',
      track: 'Track',
      karts: 'Karts',
      racing: 'Racing',
      events: 'Events',
      facilities: 'Facilities'
    },
    viewsCount: 'views',
    likesCount: 'likes'
  }
};

// Mock gallery data with placeholder images
const galleryItems = [
  {
    id: 1,
    category: 'track',
    title: 'Professional Racing Track',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    alt: 'Kartodrom Albania Track View',
    views: 2450,
    likes: 189,
    isVideo: false
  },
  {
    id: 2,
    category: 'karts',
    title: 'SODI RT8 270cc Karts',
    src: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop',
    alt: 'Professional Go-Karts',
    views: 1890,
    likes: 245,
    isVideo: false
  },
  {
    id: 3,
    category: 'racing',
    title: 'Racing Action',
    src: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop',
    alt: 'Go-Kart Racing Action',
    views: 3200,
    likes: 402,
    isVideo: true
  },
  {
    id: 4,
    category: 'facilities',
    title: 'Modern Facilities',
    src: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=600&fit=crop',
    alt: 'Kartodrom Facilities',
    views: 1200,
    likes: 95,
    isVideo: false
  },
  {
    id: 5,
    category: 'events',
    title: 'Championship Events',
    src: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=600&fit=crop',
    alt: 'Racing Championship',
    views: 2800,
    likes: 356,
    isVideo: false
  },
  {
    id: 6,
    category: 'track',
    title: 'Night Racing',
    src: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop',
    alt: 'Night Racing Experience',
    views: 1650,
    likes: 124,
    isVideo: false
  },
  {
    id: 7,
    category: 'karts',
    title: 'Kart Details',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    alt: 'Go-Kart Close Up',
    views: 980,
    likes: 87,
    isVideo: false
  },
  {
    id: 8,
    category: 'racing',
    title: 'Professional Racing',
    src: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop',
    alt: 'Professional Go-Kart Racing',
    views: 4100,
    likes: 521,
    isVideo: true
  },
  {
    id: 9,
    category: 'events',
    title: 'Corporate Events',
    src: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=600&fit=crop',
    alt: 'Corporate Racing Events',
    views: 1750,
    likes: 198,
    isVideo: false
  }
];

export function GalleryEnhanced({ lang }: GalleryEnhancedProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [likedItems, setLikedItems] = useState<Set<number>>(new Set());
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const categories = Object.entries(t.categories);
  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlay && selectedImage !== null) {
      autoPlayRef.current = setInterval(() => {
        const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
        const nextIndex = (currentIndex + 1) % filteredItems.length;
        setSelectedImage(filteredItems[nextIndex].id);
      }, 3000);
    } else {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlay, selectedImage, filteredItems]);

  const handleLike = (itemId: number) => {
    setLikedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const openLightbox = (itemId: number) => {
    setSelectedImage(itemId);
    setIsAutoPlay(false);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsAutoPlay(false);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    } else {
      newIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredItems[newIndex].id);
  };

  const selectedItem = selectedImage ? galleryItems.find(item => item.id === selectedImage) : null;

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-[#39FF14]/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.05, 0.15]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 4 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-radial from-[#00E5FF]/10 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-[#39FF14] via-[#00E5FF] to-[#39FF14] bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map(([key, label]) => (
            <motion.button
              key={key}
              onClick={() => setSelectedCategory(key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === key
                  ? 'bg-gradient-to-r from-[#39FF14] to-[#00E5FF] text-black shadow-lg shadow-[#39FF14]/30'
                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              {label}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.4,
                  delay: index * 0.05
                }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
                onClick={() => openLightbox(item.id)}
              >
                {/* Image */}
                <div className="relative w-full h-full bg-gray-800">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Video indicator */}
                  {item.isVideo && (
                    <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-full p-2">
                      <Play className="w-4 h-4 text-white" />
                    </div>
                  )}
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-300">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {item.views.toLocaleString()} {t.viewsCount}
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart 
                          className={`w-4 h-4 ${likedItems.has(item.id) ? 'fill-red-500 text-red-500' : ''}`} 
                        />
                        {item.likes + (likedItems.has(item.id) ? 1 : 0)} {t.likesCount}
                      </div>
                    </div>
                  </div>
                  
                  {/* Zoom indicator */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 border-2 border-transparent rounded-2xl"
                  whileHover={{
                    borderColor: '#39FF14',
                    boxShadow: '0 0 20px rgba(57, 255, 20, 0.3)'
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Navigation */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('prev');
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('next');
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Controls */}
            <div className="absolute top-4 right-4 flex items-center gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsAutoPlay(!isAutoPlay);
                }}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
              >
                {isAutoPlay ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white" />}
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleLike(selectedItem.id);
                }}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
              >
                <Heart 
                  className={`w-5 h-5 ${likedItems.has(selectedItem.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} 
                />
              </button>
              
              <button
                onClick={closeLightbox}
                className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  className="object-contain"
                />
                
                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white text-2xl font-bold mb-2">{selectedItem.title}</h3>
                  <div className="flex items-center gap-6 text-gray-300">
                    <div className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      {selectedItem.views.toLocaleString()} {t.viewsCount}
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className={`w-5 h-5 ${likedItems.has(selectedItem.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      {selectedItem.likes + (likedItems.has(selectedItem.id) ? 1 : 0)} {t.likesCount}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Progress indicator */}
            {isAutoPlay && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className={`w-2 h-2 rounded-full ${
                      item.id === selectedImage ? 'bg-[#39FF14]' : 'bg-white/30'
                    }`}
                    animate={item.id === selectedImage ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}