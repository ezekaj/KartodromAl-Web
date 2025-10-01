'use client';

import { useState, useEffect } from 'react';
// // import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { 
  Camera, 
  Play, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Image as ImageIcon,
  Video,
  Instagram,
  ExternalLink,
  Download
} from 'lucide-react';
import Image from 'next/image';

interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail: string;
  title: {
    en: string;
    sq: string;
  };
  description: {
    en: string;
    sq: string;
  };
  category: 'racing' | 'track' | 'events' | 'behind-scenes';
  date: string;
  featured?: boolean;
}

// Mock gallery data
const galleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'image',
    url: '/images/gallery/race-action-1.jpg',
    thumbnail: '/images/gallery/race-action-1.jpg',
    title: {
      en: 'Intense Racing Action',
      sq: 'Aksion Intens Gare'
    },
    description: {
      en: 'Drivers pushing their limits on the main straight',
      sq: 'Shoferë që shtyjnë kufijtë në drejtkimin kryesor'
    },
    category: 'racing',
    date: '2024-01-15',
    featured: true
  },
  {
    id: '2',
    type: 'video',
    url: '/videos/race-highlight.mp4',
    thumbnail: '/images/gallery/video-thumbnail-1.jpg',
    title: {
      en: 'Championship Final Highlights',
      sq: 'Përmbledhje Finales së Kampionatit'
    },
    description: {
      en: 'Best moments from our monthly championship final',
      sq: 'Momentet më të mira nga finalja e kampionatit mujor'
    },
    category: 'racing',
    date: '2024-01-10',
    featured: true
  },
  {
    id: '3',
    type: 'image',
    url: '/images/gallery/track-aerial.jpg',
    thumbnail: '/images/gallery/track-aerial.jpg',
    title: {
      en: 'Aerial Track View',
      sq: 'Pamje Ajrore e Pistës'
    },
    description: {
      en: 'Beautiful aerial shot of our professional racing circuit',
      sq: 'Pamje e bukur ajrore e qarkut tonë profesional të garës'
    },
    category: 'track',
    date: '2024-01-08'
  },
  {
    id: '4',
    type: 'image',
    url: '/images/gallery/group-race-1.jpg',
    thumbnail: '/images/gallery/group-race-1.jpg',
    title: {
      en: 'Corporate Team Building',
      sq: 'Ndërtim Ekipi Korporativ'
    },
    description: {
      en: 'Team building event with 25 participants',
      sq: 'Event ndërtimi ekipi me 25 pjesëmarrës'
    },
    category: 'events',
    date: '2024-01-05'
  },
  {
    id: '5',
    type: 'image',
    url: '/images/gallery/track-maintenance.jpg',
    thumbnail: '/images/gallery/track-maintenance.jpg',
    title: {
      en: 'Track Maintenance',
      sq: 'Mirëmbajtja e Pistës'
    },
    description: {
      en: 'Our professional team ensuring track safety',
      sq: 'Ekipi ynë profesional që siguron sigurinë e pistës'
    },
    category: 'behind-scenes',
    date: '2024-01-03'
  },
  {
    id: '6',
    type: 'image',
    url: '/images/gallery/sunset-racing.jpg',
    thumbnail: '/images/gallery/sunset-racing.jpg',
    title: {
      en: 'Sunset Racing Session',
      sq: 'Seancë Gare në Perëndim Dielli'
    },
    description: {
      en: 'Magic hour racing with stunning sunset backdrop',
      sq: 'Gara në orën magjike me sfond të bukur perëndimi'
    },
    category: 'racing',
    date: '2024-01-01',
    featured: true
  },
  {
    id: '7',
    type: 'video',
    url: '/videos/behind-scenes.mp4',
    thumbnail: '/images/gallery/video-thumbnail-2.jpg',
    title: {
      en: 'Behind the Scenes',
      sq: 'Pas Skenave'
    },
    description: {
      en: 'See how we prepare for race day',
      sq: 'Shikoni si përgatitemi për ditën e garës'
    },
    category: 'behind-scenes',
    date: '2023-12-28'
  },
  {
    id: '8',
    type: 'image',
    url: '/images/gallery/birthday-celebration.jpg',
    thumbnail: '/images/gallery/birthday-celebration.jpg',
    title: {
      en: 'Birthday Celebration',
      sq: 'Festim Ditëlindja'
    },
    description: {
      en: 'Special birthday package celebration',
      sq: 'Festim i paketës speciale të ditëlindjeve'
    },
    category: 'events',
    date: '2023-12-25'
  }
];

const categories = [
  { id: 'all', name: { en: 'All', sq: 'Të Gjitha' } },
  { id: 'racing', name: { en: 'Racing', sq: 'Gara' } },
  { id: 'track', name: { en: 'Track', sq: 'Pista' } },
  { id: 'events', name: { en: 'Events', sq: 'Evente' } },
  { id: 'behind-scenes', name: { en: 'Behind Scenes', sq: 'Pas Skenave' } }
];

export default function GaleriaPage({
  params: { lang }
}: {
  params: { lang: string };
}) {
  // // const t = useTranslations();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const featuredItems = galleryItems.filter(item => item.featured);

  const openModal = (item: GalleryItem, index: number) => {
    setSelectedItem(item);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setCurrentIndex(nextIndex);
    setSelectedItem(filteredItems[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setCurrentIndex(prevIndex);
    setSelectedItem(filteredItems[prevIndex]);
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (!selectedItem) return;
    
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowRight') {
      nextImage();
    } else if (e.key === 'ArrowLeft') {
      prevImage();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [selectedItem, currentIndex]);

  return (
    <div className="min-h-screen bg-gray-900">
      <Header lang={lang} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-6xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6"
            >
              <span className="text-racing-lime">Gallery</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              {lang === 'sq' 
                ? 'Eksploroni momentet më të mira nga pista jonë, nga garat emocionuese te eventet speciale.'
                : 'Explore the best moments from our track, from thrilling races to special events.'
              }
            </motion.p>
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold text-white mb-8 text-center"
            >
              Featured <span className="text-racing-lime">Highlights</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {featuredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative cursor-pointer overflow-hidden rounded-lg border-2 border-racing-lime/30 hover:border-racing-lime transition-all duration-300"
                  onClick={() => openModal(item, index)}
                >
                  <div className="relative aspect-video">
                    <Image
                      src={item.thumbnail}
                      alt={item.title[lang as 'en' | 'sq']}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      {item.type === 'video' ? (
                        <Play className="w-12 h-12 text-racing-lime" />
                      ) : (
                        <ImageIcon className="w-12 h-12 text-racing-lime" />
                      )}
                    </div>

                    {/* Type Badge */}
                    <div className="absolute top-3 right-3">
                      <div className="bg-gray-900/80 px-2 py-1 rounded-full flex items-center gap-1">
                        {item.type === 'video' ? (
                          <Video className="w-3 h-3 text-racing-cyan" />
                        ) : (
                          <Camera className="w-3 h-3 text-racing-cyan" />
                        )}
                        <span className="text-xs text-white uppercase">{item.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-800/50">
                    <h3 className="text-lg font-bold text-white mb-2">
                      {item.title[lang as 'en' | 'sq']}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {item.description[lang as 'en' | 'sq']}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 px-4 bg-black/50">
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
                      ? 'bg-racing-lime text-black shadow-[0_0_20px_rgba(57,255,20,0.3)]'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800 border border-gray-700'
                  }`}
                >
                  {category.name[lang as 'en' | 'sq']}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Main Gallery */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="group relative cursor-pointer overflow-hidden rounded-lg border border-gray-700 hover:border-racing-cyan/50 transition-all duration-300"
                  onClick={() => openModal(item, index)}
                >
                  <div className="relative aspect-square">
                    <Image
                      src={item.thumbnail}
                      alt={item.title[lang as 'en' | 'sq']}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-bold text-sm mb-1">
                          {item.title[lang as 'en' | 'sq']}
                        </h3>
                        <p className="text-gray-300 text-xs">
                          {new Date(item.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Type Icon */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.type === 'video' ? (
                        <Play className="w-6 h-6 text-racing-lime" />
                      ) : (
                        <Camera className="w-6 h-6 text-racing-lime" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-16">
                <Camera className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">
                  {lang === 'sq' 
                    ? 'Asnjë media e gjetur për këtë kategori.'
                    : 'No media found for this category.'
                  }
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Instagram CTA */}
        <section className="py-16 px-4 bg-gradient-to-t from-gray-900 to-black">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-white mb-6"
            >
              Follow Us on <span className="text-pink-500">Instagram</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 mb-8"
            >
              {lang === 'sq' 
                ? 'Mos humbni asnjë moment nga aventurat tona në pistë!'
                : 'Don\'t miss any moments from our track adventures!'
              }
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              onClick={() => window.open('https://instagram.com/kartodromalb', '_blank')}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transition-all duration-300"
            >
              <Instagram className="w-6 h-6" />
              @kartodromalb
              <ExternalLink className="w-4 h-4" />
            </motion.button>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-gray-800 rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-gray-900/80 hover:bg-gray-900 text-white p-2 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-gray-900/80 hover:bg-gray-900 text-white p-2 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-gray-900/80 hover:bg-gray-900 text-white p-2 rounded-full transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Media */}
              <div className="relative aspect-video">
                {selectedItem.type === 'video' ? (
                  <video
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                    poster={selectedItem.thumbnail}
                  >
                    <source src={selectedItem.url} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <Image
                    src={selectedItem.url}
                    alt={selectedItem.title[lang as 'en' | 'sq']}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {selectedItem.title[lang as 'en' | 'sq']}
                </h2>
                <p className="text-gray-300 mb-4">
                  {selectedItem.description[lang as 'en' | 'sq']}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">
                    {new Date(selectedItem.date).toLocaleDateString()}
                  </span>
                  <span className="text-racing-cyan text-sm capitalize">
                    {selectedItem.category.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}