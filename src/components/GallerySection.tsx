import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types';
import { GALLERY_ITEMS } from '../data';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'dishes' | 'ambience' | 'heritage'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const filters = [
    { id: 'all', name: 'All Chronicles' },
    { id: 'dishes', name: 'Bespoke Dishes' },
    { id: 'ambience', name: 'Elite Ambience' },
    { id: 'heritage', name: 'Clay & Fire Heritage' }
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIndex) => {
      if (prevIndex === null) return null;
      return prevIndex === 0 ? filteredItems.length - 1 : prevIndex - 1;
    });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIndex) => {
      if (prevIndex === null) return null;
      return prevIndex === filteredItems.length - 1 ? 0 : prevIndex + 1;
    });
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-black relative">
      {/* Decorative Blur Ambient light */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-gold-950/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-mono tracking-[0.3em] text-gold-400 uppercase block">
            A VISUAL JOURNEY
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-gold-gradient tracking-wide font-bold">
            The Golden Gallery
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
          </div>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Step inside our sanctuary of luxury. Explore the handcrafted details of our opulent chambers, fine-dining plating, and heritage roasting.
          </p>
        </div>

        {/* Gallery Filter Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-12 border-b border-gold-400/10 pb-4 max-w-3xl mx-auto">
          {filters.map((fil) => (
            <button
              key={fil.id}
              onClick={() => {
                setActiveFilter(fil.id as any);
                setLightboxIndex(null); // Reset lightbox when filter changes
              }}
              className={`px-4 py-2 font-mono text-[10px] sm:text-xs tracking-widest uppercase transition-all rounded-none cursor-pointer border ${
                activeFilter === fil.id
                  ? 'bg-gold-400/10 text-gold-300 border-gold-400/50 shadow-[0_0_10px_rgba(204,165,108,0.15)] font-bold'
                  : 'text-gray-500 border-transparent hover:text-gold-300/80 hover:border-gold-300/10'
              }`}
            >
              {fil.name}
            </button>
          ))}
        </div>

        {/* Bento/Grid Gallery Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-square overflow-hidden border border-gold-400/10 bg-neutral-900 cursor-pointer"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dim overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  {/* Floating icons and text */}
                  <div className="space-y-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-flex items-center gap-1.5 text-gold-400 text-[9px] font-mono tracking-widest uppercase mb-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Explore Aspect</span>
                    </span>
                    <h4 className="font-serif text-gold-100 text-lg sm:text-xl font-bold">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">
                      {item.category} Collection
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Overlay */}
        <AnimatePresence>
          {lightboxIndex !== null && currentItem && (
            <>
              {/* Lightbox Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.95 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="fixed inset-0 bg-black z-50 flex flex-col justify-between p-6"
              >
                {/* Lightbox Header */}
                <div className="flex items-center justify-between text-gray-400 z-50">
                  <div>
                    <h4 className="font-serif text-lg text-gold-300">{currentItem.title}</h4>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                      {currentItem.category} chronicle • {lightboxIndex + 1} of {filteredItems.length}
                    </p>
                  </div>
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="p-2 hover:text-gold-300 transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Main Lightbox Image Viewport */}
                <div className="relative flex-1 flex items-center justify-center max-h-[75vh]">
                  {/* Left arrow */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-0 sm:left-4 z-50 p-2.5 bg-black/60 border border-gold-400/20 text-gold-400 hover:text-gold-200 cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  {/* Image container */}
                  <motion.img
                    key={currentItem.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="max-w-full max-h-full object-contain border border-gold-400/20 shadow-2xl"
                    referrerPolicy="no-referrer"
                  />

                  {/* Right arrow */}
                  <button
                    onClick={handleNext}
                    className="absolute right-0 sm:right-4 z-50 p-2.5 bg-black/60 border border-gold-400/20 text-gold-400 hover:text-gold-200 cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {/* Lightbox Footer */}
                <div className="text-center font-mono text-[10px] tracking-widest text-gold-400/50 z-50">
                  ROYAL SPICE CHRONICLES • ALL RIGHTS RESERVED
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
