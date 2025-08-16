'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Instagram, 
  Play, 
  Pause,
  Download,
  Share2,
  Heart,
  MessageCircle,
  ZoomIn,
  Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  caption?: string;
  likes?: number;
  comments?: number;
  timestamp?: string;
  tags?: string[];
  isInstagram?: boolean;
}

interface GalleryProps {
  items: MediaItem[];
  columns?: 2 | 3 | 4;
  showFilters?: boolean;
  showInstagramFeed?: boolean;
  className?: string;
}

const DEMO_GALLERY_ITEMS: MediaItem[] = [
  {
    id: '1',
    type: 'image',
    src: '/images/gallery/karting-action-1.jpg',
    thumbnail: '/images/gallery/thumbs/karting-action-1.jpg',
    caption: 'High-speed action on our professional track',
    likes: 234,
    comments: 12,
    tags: ['action', 'racing', 'speed'],
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    type: 'video',
    src: '/videos/karting-highlights.mp4',
    thumbnail: '/images/gallery/thumbs/video-1.jpg',
    caption: 'Best moments compilation from last weekend',
    likes: 456,
    comments: 28,
    tags: ['video', 'highlights', 'weekend'],
    timestamp: '2024-01-14T15:20:00Z'
  },
  // Add more demo items...
];

const FILTER_CATEGORIES = [
  { id: 'all', label: 'All', icon: Filter },
  { id: 'action', label: 'Action', icon: Play },
  { id: 'racing', label: 'Racing', icon: ChevronRight },
  { id: 'events', label: 'Events', icon: Heart },
  { id: 'instagram', label: 'Instagram', icon: Instagram },
];

export function PremiumGallery({ 
  items = DEMO_GALLERY_ITEMS, 
  columns = 3,
  showFilters = true,
  showInstagramFeed = true,
  className 
}: GalleryProps) {
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [isClient, setIsClient] = useState(false);
  const [filteredItems, setFilteredItems] = useState<MediaItem[]>(items);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredItems(items);
    } else {
      setFilteredItems(items.filter(item => 
        item.tags?.includes(activeFilter) || 
        (activeFilter === 'instagram' && item.isInstagram)
      ));
    }
  }, [activeFilter, items]);

  const openLightbox = (item: MediaItem) => {
    setSelectedItem(item);
    setIsPlaying(false);
  };

  const closeLightbox = () => {
    setSelectedItem(null);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (!selectedItem) return;
    
    const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    } else {
      newIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedItem(filteredItems[newIndex]);
    setIsPlaying(false);
  };

  const toggleVideoPlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(console.warn);
    }
    setIsPlaying(!isPlaying);
  };

  const getColumnsClass = () => {
    const colClasses = {
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-3',
      4: 'md:grid-cols-4'
    };
    return colClasses[columns];
  };

  if (!isClient) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className={cn('space-y-8', className)}>
      {/* Header */}
      <div className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black mb-4"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-lime-400">
            RACING GALLERY
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-300 max-w-2xl mx-auto"
        >
          Capture the thrill, relive the moments, and share the adrenaline
        </motion.p>
      </div>

      {/* Filters */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {FILTER_CATEGORIES.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(category.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full border transition-all',
                activeFilter === category.id
                  ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400'
                  : 'border-gray-600 bg-gray-800/50 text-gray-400 hover:border-gray-500'
              )}
            >
              <category.icon className="w-4 h-4" />
              {category.label}
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Gallery Grid */}
      <motion.div
        layout
        className={cn(
          'grid grid-cols-1 sm:grid-cols-2 gap-4',
          getColumnsClass()
        )}
      >
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.4,
                delay: index * 0.05,
                type: 'spring',
                stiffness: 100
              }}
              whileHover={{ y: -5 }}
              onClick={() => openLightbox(item)}
              className="group relative aspect-square cursor-pointer rounded-xl overflow-hidden bg-gray-900"
            >
              {/* Media Preview */}
              <div className="absolute inset-0">
                {item.type === 'image' ? (
                  <img
                    src={item.thumbnail || item.src}
                    alt={item.caption || 'Gallery item'}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <img
                      src={item.thumbnail}
                      alt={item.caption || 'Video thumbnail'}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
                      >
                        <Play className="w-6 h-6 text-white ml-1" />
                      </motion.div>
                    </div>
                  </div>
                )}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  {item.isInstagram && (
                    <Instagram className="w-4 h-4 text-pink-500" />
                  )}
                  <span className="text-xs text-gray-300 uppercase tracking-wide">
                    {item.type}
                  </span>
                </div>
                
                {item.caption && (
                  <p className="text-white text-sm font-medium line-clamp-2 mb-2">
                    {item.caption}
                  </p>
                )}

                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-3">
                    {item.likes && (
                      <div className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {item.likes}
                      </div>
                    )}
                    {item.comments && (
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {item.comments}
                      </div>
                    )}
                  </div>
                  <ZoomIn className="w-3 h-3" />
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/20 to-lime-400/20 blur-xl" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No items found</h3>
          <p className="text-gray-400">Try selecting a different filter</p>
        </motion.div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-60 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Navigation */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.1 }}
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox('prev');
              }}
              className="absolute left-6 z-60 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.1 }}
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox('next');
              }}
              className="absolute right-20 z-60 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-full flex flex-col"
            >
              {/* Media */}
              <div className="relative bg-black rounded-lg overflow-hidden">
                {selectedItem.type === 'image' ? (
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.caption || 'Gallery item'}
                    className="max-w-full max-h-[80vh] object-contain"
                  />
                ) : (
                  <div className="relative">
                    <video
                      ref={videoRef}
                      src={selectedItem.src}
                      className="max-w-full max-h-[80vh] object-contain"
                      controls={false}
                      onClick={toggleVideoPlay}
                    />
                    
                    {/* Video Controls */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleVideoPlay}
                        className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-colors"
                      >
                        {isPlaying ? (
                          <Pause className="w-8 h-8 text-white" />
                        ) : (
                          <Play className="w-8 h-8 text-white ml-1" />
                        )}
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>

              {/* Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-b-lg p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {selectedItem.caption && (
                      <p className="text-white text-lg font-medium mb-2">
                        {selectedItem.caption}
                      </p>
                    )}
                    
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      {selectedItem.likes && (
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {selectedItem.likes}
                        </div>
                      )}
                      {selectedItem.comments && (
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          {selectedItem.comments}
                        </div>
                      )}
                      {selectedItem.timestamp && (
                        <div>
                          {new Date(selectedItem.timestamp).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Tags */}
                {selectedItem.tags && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {selectedItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-cyan-400/10 text-cyan-400 rounded-full border border-cyan-400/20"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}