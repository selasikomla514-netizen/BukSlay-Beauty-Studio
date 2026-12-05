import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MessageSquare, ZoomIn } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryItem, getImageDimensions, buildServiceBookingUrl } from '../data/salonData';
import { HeroReveal, EDITORIAL_EASE, IMAGE_EASE } from './MotionPrimitives';

interface GalleryPageProps {
  galleryItems: GalleryItem[];
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ galleryItems }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Photos' },
    { id: 'braids', label: 'Braids' },
    { id: 'wigs', label: 'Wigs' },
    { id: 'nails', label: 'Nails' },
    { id: 'makeup', label: 'Makeup' },
    { id: 'salon', label: 'Salon Interior' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === selectedCategory);

  const handleOpenLightbox = (index: number) => {
    setActiveItemIndex(index);
  };

  const handleCloseLightbox = () => {
    setActiveItemIndex(null);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeItemIndex !== null && filteredItems.length > 0) {
      setActiveItemIndex((activeItemIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (activeItemIndex !== null && filteredItems.length > 0) {
      setActiveItemIndex((activeItemIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  useEffect(() => {
    if (activeItemIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItemIndex, filteredItems.length]);

  const handleBookFromLightbox = (item: GalleryItem) => {
    window.open(buildServiceBookingUrl(item.title), '_blank', 'noopener,noreferrer');
  };

  const activeItem = activeItemIndex !== null ? filteredItems[activeItemIndex] : null;

  return (
    <div className="pt-8 pb-24 space-y-12">
      {/* Gallery Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
        <HeroReveal delay={0.03} yOffset={12}>
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B] block">
            GALLERY & LOOKBOOK
          </span>
        </HeroReveal>
        <HeroReveal delay={0.1} yOffset={18}>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A]">
            Real hair, real <span className="italic text-[#7A1F2B]">Bukslay</span> work
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.16} yOffset={14}>
          <p className="text-xs sm:text-sm text-[#777777] max-w-lg mx-auto">
            Tap a photo to see it larger, then book the style in one step.
          </p>
        </HeroReveal>

        {/* Filter Pills */}
        <HeroReveal delay={0.22} yOffset={10}>
          <div className="mt-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedCategory(tab.id);
                  setActiveItemIndex(null);
                }}
                className={`editorial-btn font-ui px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap shrink-0 ${
                  selectedCategory === tab.id
                    ? 'bg-[#7A1F2B] text-white shadow-2xs'
                    : 'bg-white hover:bg-[#FAF3EE] text-[#555555] border border-[#EEEEEE] hover:border-[#D9C7B8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </HeroReveal>
      </section>

      {/* Photo Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: Math.min(idx * 0.05, 0.3),
                ease: EDITORIAL_EASE,
              }}
              onClick={() => handleOpenLightbox(idx)}
              className="editorial-card group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#EEEEEE] hover:border-[#7A1F2B] p-2 flex flex-col justify-between"
            >
              <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden isolate [transform:translateZ(0)] bg-[#FAF3EE] mb-2.5">
                <img
                  src={item.image}
                  alt={item.title}
                  width={getImageDimensions(item.image).width}
                  height={getImageDimensions(item.image).height}
                  loading="lazy"
                  decoding="async"
                  className={`editorial-img w-full h-full object-cover ${
                    item.category === 'nails' || item.category === 'salon' ? 'object-center' : 'object-top'
                  }`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-white/90 text-[#1A1A1A] flex items-center justify-center shadow-md transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="px-1 pb-1">
                <span className="font-ui text-[10px] uppercase font-semibold text-[#7A1F2B] tracking-wider block">
                  {item.categoryLabel}
                </span>
                <h3 className="font-serif text-sm font-medium text-[#1A1A1A] group-hover:text-[#7A1F2B] transition-colors duration-300 truncate">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
            onClick={handleCloseLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#EEEEEE]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={handleCloseLightbox}
                className="editorial-btn absolute top-3 right-3 z-10 p-2 text-white bg-black/50 hover:bg-[#7A1F2B] rounded-full"
                aria-label="Close image"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Main Image with Navigation Arrows */}
              <div className="relative bg-[#1A1A1A] flex items-center justify-center min-h-[350px] max-h-[500px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.title}
                    width={getImageDimensions(activeItem.image).width}
                    height={getImageDimensions(activeItem.image).height}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: IMAGE_EASE }}
                    className="w-full h-full object-contain max-h-[500px]"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {/* Prev Button */}
                <button
                  onClick={handlePrev}
                  className="editorial-btn absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 hover:bg-white text-[#1A1A1A] shadow-md"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Next Button */}
                <button
                  onClick={handleNext}
                  className="editorial-btn absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 hover:bg-white text-[#1A1A1A] shadow-md"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Bottom details bar */}
              <div className="p-6 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#EEEEEE]">
                <div>
                  <span className="font-ui text-[11px] uppercase tracking-wider font-semibold text-[#7A1F2B] block">
                    {activeItem.categoryLabel}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs text-[#666666] mt-0.5 max-w-md">
                    {activeItem.description}
                  </p>
                </div>

                <button
                  onClick={() => handleBookFromLightbox(activeItem)}
                  className="editorial-btn font-ui w-full sm:w-auto px-6 py-2.5 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
                  <span>BOOK THIS LOOK ON WHATSAPP</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
