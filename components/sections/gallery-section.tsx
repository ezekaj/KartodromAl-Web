'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface GallerySectionProps {
  lang?: string;
}

export function GallerySection({ lang = 'sq' }: GallerySectionProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const isAlbanian = lang === 'sq';

  // Gallery images - using placeholder data structure
  // In real implementation, these would come from a CMS or API
  const galleryImages = [
    {
      id: 1,
      src: '/images/gallery/track-aerial-view.jpg',
      alt: isAlbanian ? 'Pamja nga lart e pistës' : 'Aerial view of the track',
      category: 'track',
      title: isAlbanian ? 'Pista 550m' : '550m Track'
    },
    {
      id: 2,
      src: '/images/gallery/sodi-rt8-kart.jpg',
      alt: isAlbanian ? 'Kart SODI RT8' : 'SODI RT8 Kart',
      category: 'karts',
      title: 'SODI RT8 270cc'
    },
    {
      id: 3,
      src: '/images/gallery/racing-action.jpg',
      alt: isAlbanian ? 'Veprim gare' : 'Racing action',
      category: 'racing',
      title: isAlbanian ? 'Gara intensive' : 'Intensive racing'
    },
    {
      id: 4,
      src: '/images/gallery/starting-line.jpg',
      alt: isAlbanian ? 'Vija e startit' : 'Starting line',
      category: 'track',
      title: isAlbanian ? 'Vija e startit' : 'Starting line'
    },
    {
      id: 5,
      src: '/images/gallery/safety-equipment.jpg',
      alt: isAlbanian ? 'Ekuipment sigurie' : 'Safety equipment',
      category: 'safety',
      title: isAlbanian ? 'Ekuipment sigurie' : 'Safety equipment'
    },
    {
      id: 6,
      src: '/images/gallery/group-racing.jpg',
      alt: isAlbanian ? 'Gara grupi' : 'Group racing',
      category: 'racing',
      title: isAlbanian ? 'Gara grupi' : 'Group racing'
    },
    {
      id: 7,
      src: '/images/gallery/track-turns.jpg',
      alt: isAlbanian ? 'Kthesat e pistës' : 'Track turns',
      category: 'track',
      title: isAlbanian ? 'Kthesat teknike' : 'Technical turns'
    },
    {
      id: 8,
      src: '/images/gallery/finish-celebration.jpg',
      alt: isAlbanian ? 'Festim në finish' : 'Finish celebration',
      category: 'racing',
      title: isAlbanian ? 'Festim fitore' : 'Victory celebration'
    }
  ];

  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: isAlbanian ? 'Të gjitha' : 'All' },
    { id: 'track', name: isAlbanian ? 'Pista' : 'Track' },
    { id: 'karts', name: isAlbanian ? 'Kart' : 'Karts' },
    { id: 'racing', name: isAlbanian ? 'Gara' : 'Racing' },
    { id: 'safety', name: isAlbanian ? 'Siguria' : 'Safety' }
  ];

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (imageIndex: number) => {
    setSelectedImage(imageIndex);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = selectedImage;
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
    }
    
    setSelectedImage(newIndex);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-900er">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-racing-lime/10 border border-racing-lime/20 mb-6">
            <span className="text-racing-lime font-medium text-sm">
              {isAlbanian ? 'Galeria' : 'Gallery'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {isAlbanian 
              ? "Shijoni eksperiencën vizuale"
              : "Experience the visual journey"
            }
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            {isAlbanian 
              ? "Eksploroni pistin tonë 550m, kartet SODI RT8 dhe momentet e papërshkrueshme të adrenalina."
              : "Explore our 550m track, SODI RT8 karts, and unforgettable moments of adrenaline."
            }
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-racing-lime text-black'
                  : 'bg-gray-900/50 text-gray-300 border border-racing-lime/20 hover:border-racing-lime/40 hover:text-racing-lime'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div 
              key={image.id}
              className="group relative aspect-square bg-gray-900/50 rounded-lg overflow-hidden cursor-pointer border border-racing-lime/20 hover:border-racing-lime/40 transition-all duration-200"
              onClick={() => openLightbox(index)}
            >
              {/* Placeholder for actual image */}
              <div className="w-full h-full bg-gradient-to-br from-gray-900er to-gray-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-racing-lime/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-racing-lime text-2xl">📸</span>
                  </div>
                  <h3 className="text-white font-medium text-sm">{image.title}</h3>
                  <p className="text-gray-400 text-xs mt-1">{image.alt}</p>
                </div>
              </div>
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <div className="text-center">
                  <Maximize2 className="w-8 h-8 text-racing-lime mx-auto mb-2" />
                  <p className="text-white font-medium">{image.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-12 h-12 bg-gray-900/80 hover:bg-racing-lime/20 rounded-full flex items-center justify-center text-white hover:text-racing-lime transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-900/80 hover:bg-racing-lime/20 rounded-full flex items-center justify-center text-white hover:text-racing-lime transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-900/80 hover:bg-racing-lime/20 rounded-full flex items-center justify-center text-white hover:text-racing-lime transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Container */}
            <div className="max-w-6xl max-h-[90vh] relative">
              {/* Placeholder for selected image */}
              <div className="w-full h-96 sm:h-[60vh] bg-gradient-to-br from-gray-900er to-gray-900 rounded-lg flex items-center justify-center border border-racing-lime/20">
                <div className="text-center">
                  <div className="w-24 h-24 bg-racing-lime/20 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <span className="text-racing-lime text-4xl">📸</span>
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-2">
                    {filteredImages[selectedImage]?.title}
                  </h3>
                  <p className="text-gray-300 text-lg">
                    {filteredImages[selectedImage]?.alt}
                  </p>
                  <div className="mt-6 text-sm text-gray-400">
                    {selectedImage + 1} / {filteredImages.length}
                  </div>
                </div>
              </div>
            </div>

            {/* Keyboard hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 text-sm">
              {isAlbanian 
                ? 'Përdor shigjetat ose kliko për të naviguar'
                : 'Use arrow keys or click to navigate'}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-racing-lime/10 to-racing-cyan/10 rounded-2xl p-8 border border-racing-lime/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              {isAlbanian ? 'Gati të krijosh kujtimet e tua?' : 'Ready to create your own memories?'}
            </h3>
            <p className="text-gray-300 mb-6">
              {isAlbanian 
                ? 'Rezervo tani dhe bëhu pjesë e këtyre momenteve të paharrueshme.'
                : 'Book now and become part of these unforgettable moments.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-racing-lime hover:bg-racing-cyan text-black font-bold py-3 px-8 rounded-lg transition-colors duration-200">
                {isAlbanian ? 'REZERVO TANI' : 'BOOK NOW'}
              </button>
              <button className="border-2 border-racing-lime text-racing-lime hover:bg-racing-lime hover:text-black font-bold py-3 px-8 rounded-lg transition-all duration-200">
                {isAlbanian ? 'SHIKO MË SHUMË' : 'VIEW MORE'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}