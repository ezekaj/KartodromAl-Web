'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Camera, 
  Play, 
  Eye, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Download,
  Share,
  Heart,
  Instagram,
  Facebook,
  Video
} from 'lucide-react';

interface ProfessionalGalleryProps {
  lang: string;
}

const translations = {
  sq: {
    badge: 'Galeria Jonë',
    title: 'Momentet më të Mira',
    subtitle: 'të Racing-ut',
    description: 'Shikoni momentet më të mira nga pista jonë - nga garat e zjarrta tek gëzimi i fituesve. Çdo fotografi tregon një histori adrenalini dhe argëtimi.',
    categories: [
      { name: 'Të Gjitha', slug: 'all' },
      { name: 'Racing', slug: 'racing' },
      { name: 'Evente', slug: 'events' },
      { name: 'Karta', slug: 'karts' },
      { name: 'Fitues', slug: 'winners' },
      { name: 'Pista', slug: 'track' }
    ],
    viewImage: 'Shiko Imazhin',
    watchVideo: 'Shiko Videon',
    close: 'Mbyll',
    previous: 'Mëparshëm',
    next: 'Tjetër',
    download: 'Shkarkoni',
    share: 'Ndaj',
    like: 'Pëlqej',
    viewAll: 'Shiko të Gjitha',
    totalPhotos: 'fotografi gjithsej'
  },
  en: {
    badge: 'Our Gallery',
    title: 'Best Racing',
    subtitle: 'Moments',
    description: 'See the best moments from our track - from heated races to the joy of winners. Every photo tells a story of adrenaline and entertainment.',
    categories: [
      { name: 'All', slug: 'all' },
      { name: 'Racing', slug: 'racing' },
      { name: 'Events', slug: 'events' },
      { name: 'Karts', slug: 'karts' },
      { name: 'Winners', slug: 'winners' },
      { name: 'Track', slug: 'track' }
    ],
    viewImage: 'View Image',
    watchVideo: 'Watch Video',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    download: 'Download',
    share: 'Share',
    like: 'Like',
    viewAll: 'View All',
    totalPhotos: 'total photos'
  }
};

// Sample gallery data
const galleryItems = [
  { 
    id: 1, 
    type: 'image', 
    src: '/images/gallery/racing-1.jpg', 
    category: 'racing',
    title: 'Intense Racing Action',
    likes: 124,
    featured: true
  },
  { 
    id: 2, 
    type: 'video', 
    src: '/images/gallery/track-video.mp4', 
    thumbnail: '/images/gallery/track-thumb.jpg',
    category: 'track',
    title: 'Track Overview',
    likes: 89
  },
  { 
    id: 3, 
    type: 'image', 
    src: '/images/gallery/winners-1.jpg', 
    category: 'winners',
    title: 'Championship Winners',
    likes: 156,
    featured: true
  },
  { 
    id: 4, 
    type: 'image', 
    src: '/images/gallery/karts-1.jpg', 
    category: 'karts',
    title: 'SODI RT8 Karts',
    likes: 78
  },
  { 
    id: 5, 
    type: 'image', 
    src: '/images/gallery/event-1.jpg', 
    category: 'events',
    title: 'Corporate Event',
    likes: 92
  },
  { 
    id: 6, 
    type: 'image', 
    src: '/images/gallery/racing-2.jpg', 
    category: 'racing',
    title: 'Close Competition',
    likes: 134
  },
  { 
    id: 7, 
    type: 'video', 
    src: '/images/gallery/racing-video.mp4', 
    thumbnail: '/images/gallery/racing-thumb.jpg',
    category: 'racing',
    title: 'Race Highlights',
    likes: 201,
    featured: true
  },
  { 
    id: 8, 
    type: 'image', 
    src: '/images/gallery/track-1.jpg', 
    category: 'track',
    title: 'Professional Track',
    likes: 67
  }
];

export function ProfessionalGallery({ lang }: ProfessionalGalleryProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [likedImages, setLikedImages] = useState<Set<number>>(new Set());

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const handleLike = (id: number) => {
    const newLiked = new Set(likedImages);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedImages(newLiked);
  };

  const nextImage = () => {
    if (selectedImage === null) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[nextIndex].id);
  };

  const prevImage = () => {
    if (selectedImage === null) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedImage(filteredItems[prevIndex].id);
  };

  const selectedItem = selectedImage ? galleryItems.find(item => item.id === selectedImage) : null;

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-32 left-16 w-72 h-72 bg-racing-lime/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-racing-cyan/5 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        
        {/* Photo grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(57, 255, 20, 0.5), rgba(57, 255, 20, 0.5) 1px, transparent 1px, transparent 20px),
                           repeating-linear-gradient(90deg, rgba(57, 255, 20, 0.5), rgba(57, 255, 20, 0.5) 1px, transparent 1px, transparent 20px)`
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
              <Camera className="w-5 h-5 text-racing-lime mr-2" />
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
            className="inline-flex items-center gap-2 text-gray-400 text-sm"
          >
            <Camera className="w-4 h-4 text-racing-lime" />
            <span>{galleryItems.length}+ {t.totalPhotos}</span>
          </motion.div>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {t.categories.map((category, index) => (
            <motion.button
              key={category.slug}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              viewport={{ once: true }}
              onClick={() => setSelectedCategory(category.slug)}
              className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                selectedCategory === category.slug
                  ? 'bg-gradient-to-r from-racing-lime to-racing-cyan text-black shadow-lg shadow-racing-lime/25'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl ${
                item.featured ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setSelectedImage(item.id)}
            >
              {/* Background glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-3xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300"></div>
              
              {/* Image container */}
              <div className="relative bg-black/80 rounded-3xl overflow-hidden border border-white/10 group-hover:border-racing-lime/30 transition-all duration-300">
                
                {/* Image/Video placeholder */}
                <div className={`relative bg-gradient-to-br from-gray-800 to-gray-900 ${
                  item.featured ? 'aspect-square' : 'aspect-[4/3]'
                }`}>
                  {/* Placeholder pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-racing-lime/10 to-racing-cyan/10"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-4xl font-black text-white/20">
                      {item.type === 'video' ? 'VIDEO' : 'PHOTO'}
                    </div>
                  </div>
                  
                  {/* Type indicator */}
                  <div className="absolute top-4 right-4 z-10">
                    <div className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                      {item.type === 'video' ? (
                        <Video className="w-5 h-5 text-racing-lime" />
                      ) : (
                        <Camera className="w-5 h-5 text-racing-cyan" />
                      )}
                    </div>
                  </div>

                  {/* Featured badge */}
                  {item.featured && (
                    <div className="absolute top-4 left-4 z-10">
                      <div className="px-3 py-1 bg-racing-lime/90 text-black text-xs font-bold rounded-full">
                        FEATURED
                      </div>
                    </div>
                  )}
                </div>

                {/* Overlay content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    
                    {/* Title */}
                    <h3 className="text-white font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {item.title}
                    </h3>

                    {/* Actions */}
                    <div className="flex items-center justify-between transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      <div className="flex items-center gap-3">
                        {/* View button */}
                        <button className="flex items-center gap-2 px-4 py-2 bg-racing-lime/20 backdrop-blur-sm text-racing-lime text-sm font-medium rounded-xl hover:bg-racing-lime/30 transition-colors">
                          {item.type === 'video' ? <Play className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          {item.type === 'video' ? t.watchVideo : t.viewImage}
                        </button>
                      </div>

                      {/* Like button */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(item.id);
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                          likedImages.has(item.id)
                            ? 'bg-racing-red/20 text-racing-red'
                            : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${likedImages.has(item.id) ? 'fill-current' : ''}`} />
                        <span className="text-xs font-medium">
                          {item.likes + (likedImages.has(item.id) ? 1 : 0)}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-racing-lime/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More / View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative group inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-racing-lime to-racing-cyan rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Want to See More?
              </h3>
              <p className="text-gray-300 mb-6">
                Follow us on social media for daily updates and exclusive behind-the-scenes content
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-racing-lime to-racing-cyan text-black font-bold rounded-xl shadow-lg hover:shadow-racing-lime/25 transition-all duration-300 flex items-center gap-2"
                >
                  <Camera className="w-5 h-5" />
                  {t.viewAll}
                </motion.button>
                
                <div className="flex items-center gap-4">
                  <div className="w-px h-8 bg-gray-600 hidden sm:block"></div>
                  <div className="flex gap-3">
                    <button className="p-3 bg-white/10 hover:bg-racing-lime/20 rounded-xl transition-colors">
                      <Instagram className="w-5 h-5 text-racing-lime" />
                    </button>
                    <button className="p-3 bg-white/10 hover:bg-racing-cyan/20 rounded-xl transition-colors">
                      <Facebook className="w-5 h-5 text-racing-cyan" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation buttons */}
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image container */}
          <div className="relative max-w-4xl max-h-[80vh] w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative bg-gray-900 rounded-2xl overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-black text-white/20 mb-4">
                    {selectedItem.type === 'video' ? 'VIDEO' : 'PHOTO'}
                  </div>
                  <div className="text-xl text-white font-bold">{selectedItem.title}</div>
                </div>
              </div>
            </div>

            {/* Action bar */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleLike(selectedItem.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    likedImages.has(selectedItem.id)
                      ? 'bg-racing-red/20 text-racing-red'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${likedImages.has(selectedItem.id) ? 'fill-current' : ''}`} />
                  <span>{selectedItem.likes + (likedImages.has(selectedItem.id) ? 1 : 0)}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors">
                  <Share className="w-5 h-5" />
                </button>
                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}