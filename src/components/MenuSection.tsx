import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Clock, Flame, GlassWater, Eye, Plus, Check } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuSectionProps {
  onAddToOrder: (item: MenuItem) => void;
  cart: { item: MenuItem; quantity: number }[];
}

export default function MenuSection({ onAddToOrder, cart }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<'starters' | 'mains' | 'desserts' | 'drinks'>('starters');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeTab);

  const categories = [
    { id: 'starters', name: 'Starters' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' }
  ];

  const handleAddItem = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToOrder(item);
    setAddedAnimationId(item.id);
    setTimeout(() => setAddedAnimationId(null), 1500);
  };

  const getSpicyIcons = (level?: number) => {
    if (!level) return null;
    return (
      <div className="flex items-center gap-0.5 text-velvet-400" title={`Spicy Level: ${level}/3`}>
        {Array.from({ length: level }).map((_, i) => (
          <Flame key={i} className="w-3.5 h-3.5 fill-current" />
        ))}
      </div>
    );
  };

  return (
    <section id="menu" className="py-24 sm:py-32 bg-black relative">
      {/* Absolute Ambient Highlights */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-950/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-mono tracking-[0.3em] text-gold-400 uppercase block">
            OUR GOURMET OFFERS
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-gold-gradient tracking-wide font-bold">
            The Culinary Compendium
          </h2>
          <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
            Select from our bespoke collection of starters, slow-braised main curries, traditional desserts, and mastercrafted botanical cocktails.
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-16 border-b border-gold-400/10 pb-6 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-6 py-2.5 font-mono text-xs md:text-sm tracking-widest uppercase transition-all rounded-none cursor-pointer border ${
                activeTab === cat.id
                  ? 'bg-gold-gradient text-black border-gold-400 font-bold shadow-[0_0_15px_rgba(204,165,108,0.2)]'
                  : 'text-gray-400 border-transparent hover:text-gold-300 hover:border-gold-300/20'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isInCart = cart.some(c => c.item.id === item.id);
              const isAddedAnimation = addedAnimationId === item.id;
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="group bg-neutral-950 border border-gold-300/10 hover:border-gold-400/40 p-4 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Image Container */}
                    <div className="relative aspect-[4/3] overflow-hidden border border-gold-400/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      
                      {/* Image Overlays */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[80%]">
                        {item.tags.slice(0, 2).map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[8px] tracking-wider uppercase font-mono bg-velvet-800 text-gold-100 border border-gold-400/20 px-2 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* View Button Overlay on Hover */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                        <span className="flex items-center gap-1.5 text-xs font-mono tracking-widest text-gold-300 bg-black/80 border border-gold-400/40 px-4 py-2 uppercase">
                          <Eye className="w-4 h-4" />
                          <span>View Platter</span>
                        </span>
                      </div>
                    </div>

                    {/* Metadata (Name, Price, Spices) */}
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-serif text-xl text-gold-100 group-hover:text-gold-300 transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-serif text-lg text-gold-400 font-bold shrink-0">
                          ₹{item.price}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">
                          {item.prepTime || '15 mins'} prep
                        </span>
                        {getSpicyIcons(item.spicyLevel)}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Add To Order Trigger */}
                  <div className="pt-4 mt-4 border-t border-gold-400/10 flex items-center justify-between">
                    <span className="text-[10px] text-gold-300/60 font-mono uppercase tracking-widest">
                      {item.category}
                    </span>
                    <button
                      onClick={(e) => handleAddItem(item, e)}
                      className={`px-4 py-1.5 text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer border ${
                        isAddedAnimation
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : isInCart
                          ? 'bg-neutral-900 text-gold-300 border-gold-400/30 hover:bg-gold-950/20'
                          : 'bg-transparent text-gray-400 border-gray-400/30 hover:text-gold-300 hover:border-gold-300'
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        {isAddedAnimation ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Added!
                          </>
                        ) : isInCart ? (
                          <>Add More</>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" /> Add To Order
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Detailed Delicacy Drawer Modal */}
        <AnimatePresence>
          {selectedItem && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
              />
              
              {/* Modal Container */}
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-neutral-950 border border-gold-400/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-none shadow-2xl relative"
                >
                  {/* Banner Image */}
                  <div className="relative h-64 sm:h-80 w-full overflow-hidden border-b border-gold-400/20">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      className="w-full h-full object-cover filter brightness-90"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                    
                    {/* Close Button */}
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="absolute top-4 right-4 bg-black/60 hover:bg-black border border-gold-400/40 hover:border-gold-300 text-gold-400 p-2 cursor-pointer transition-colors rounded-none"
                    >
                      ✕
                    </button>

                    {/* Title Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {selectedItem.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-[8px] sm:text-[9px] tracking-wider uppercase font-mono bg-velvet-800 text-gold-100 border border-gold-400/20 px-2 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="font-serif text-3xl text-gold-gradient-bright font-bold">
                        {selectedItem.name}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-6">
                    {/* Meta Info Row */}
                    <div className="grid grid-cols-3 gap-4 py-3 border-y border-gold-400/10 font-mono text-xs">
                      <div className="text-center">
                        <span className="block text-gray-500 uppercase tracking-widest text-[9px] mb-1">Gourmet Price</span>
                        <span className="text-gold-300 font-bold text-sm">₹{selectedItem.price}</span>
                      </div>
                      <div className="text-center border-x border-gold-400/10 flex flex-col items-center justify-center">
                        <span className="block text-gray-500 uppercase tracking-widest text-[9px] mb-1">Kitchen Prep</span>
                        <span className="text-gray-300 font-semibold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-gold-400" />
                          {selectedItem.prepTime || '15 mins'}
                        </span>
                      </div>
                      <div className="text-center flex flex-col items-center justify-center">
                        <span className="block text-gray-500 uppercase tracking-widest text-[9px] mb-1">Spiciness</span>
                        <span className="text-gray-300 font-semibold">
                          {selectedItem.spicyLevel ? getSpicyIcons(selectedItem.spicyLevel) : 'None'}
                        </span>
                      </div>
                    </div>

                    {/* Narrative Description */}
                    <div className="space-y-2">
                      <h4 className="font-serif text-gold-300 text-sm tracking-widest uppercase">Gastronomical Narrative</h4>
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                        {selectedItem.description}
                      </p>
                    </div>

                    {/* Ingredients list */}
                    {selectedItem.ingredients && selectedItem.ingredients.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-serif text-gold-300 text-sm tracking-widest uppercase">Selected Organic Ingredients</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedItem.ingredients.map((ing, idx) => (
                            <span
                              key={idx}
                              className="text-xs text-gray-400 bg-neutral-900 border border-gold-300/5 px-3 py-1.5 font-sans"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Sommelier Pairing */}
                    {selectedItem.winePairing && (
                      <div className="p-4 bg-velvet-950/40 border border-gold-300/10 space-y-1">
                        <div className="flex items-center gap-2 text-gold-400 font-serif font-bold text-sm">
                          <GlassWater className="w-4 h-4 text-gold-300" />
                          <span>Master Sommelier Recommendation</span>
                        </div>
                        <p className="text-xs text-gray-300 italic font-sans leading-relaxed">
                          We recommend pairing this majestic dish with <strong className="text-gold-200">{selectedItem.winePairing}</strong> to enrich the complex spices and heavy aromas.
                        </p>
                      </div>
                    )}

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-gold-400/10 flex flex-col sm:flex-row items-center gap-4">
                      <button
                        onClick={(e) => {
                          handleAddItem(selectedItem, e);
                          setSelectedItem(null);
                        }}
                        className="w-full sm:flex-1 bg-gold-gradient text-black font-bold uppercase tracking-widest text-xs py-3.5 rounded-none border border-gold-400/50 hover:shadow-[0_0_15px_rgba(204,165,108,0.4)] transition-all cursor-pointer"
                      >
                        Add to Royal Order Platter
                      </button>
                      <button
                        onClick={() => setSelectedItem(null)}
                        className="w-full sm:w-auto px-6 py-3.5 bg-transparent hover:bg-gold-400/5 text-gray-400 hover:text-gold-200 font-mono text-xs tracking-widest uppercase border border-gray-400/20 transition-all cursor-pointer"
                      >
                        Dismiss Platter
                      </button>
                    </div>

                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
