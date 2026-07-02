import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, UtensilsCrossed, Wine, Plus, Check } from 'lucide-react';
import { MenuItem } from '../types';
import { CHEFS_SPECIALS } from '../data';

interface ChefsSpecialProps {
  onAddToOrder: (item: MenuItem) => void;
}

export default function ChefsSpecial({ onAddToOrder }: ChefsSpecialProps) {
  const [addedItemIds, setAddedItemIds] = useState<string[]>([]);

  const handleAddItem = (item: MenuItem) => {
    onAddToOrder(item);
    setAddedItemIds(prev => [...prev, item.id]);
    setTimeout(() => {
      setAddedItemIds(prev => prev.filter(id => id !== item.id));
    }, 1500);
  };

  return (
    <section id="chefs-special" className="py-24 sm:py-32 bg-radial-luxury relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-velvet-950/40 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-xs sm:text-sm font-mono tracking-[0.3em] text-gold-400 uppercase block">
            ROYAL SIGNATURE PLATTERS
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-gold-gradient tracking-wide font-bold">
            The Executive Chef&apos;s Specials
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
          </div>
          <p className="text-gray-400 text-sm sm:text-base italic font-serif leading-relaxed">
            &ldquo;We select rare spices, premium cuts, and edible gold leaf to orchestrate an imperial dining experience reserved only for the true epicureans.&rdquo;
          </p>
          <span className="block text-xs text-gold-300 font-mono tracking-wider">— Chef Kabir Dev</span>
        </div>

        {/* Specials Alternating Presentation */}
        <div className="space-y-24 sm:space-y-36">
          {CHEFS_SPECIALS.map((special, index) => {
            const isAdded = addedItemIds.includes(special.id);
            const isEven = index % 2 === 0;

            return (
              <div
                key={special.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                
                {/* Image Side */}
                <div
                  className={`lg:col-span-6 relative ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {/* Decorative outline border behind card */}
                  <div className="absolute inset-4 border border-gold-400/20 translate-x-3 translate-y-3 pointer-events-none z-0"></div>
                  
                  {/* Main Image */}
                  <div className="relative z-10 border border-gold-300/30 overflow-hidden shadow-2xl aspect-[16/10] sm:aspect-[16/9]">
                    <img
                      src={special.image}
                      alt={special.name}
                      className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Visual overlay for luxury glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/80 border border-gold-400/30 px-3.5 py-1.5 rounded-none text-gold-300 font-mono text-xs tracking-wider uppercase">
                      <UtensilsCrossed className="w-3.5 h-3.5 text-gold-400" />
                      <span>Plated Live Tableside</span>
                    </div>
                  </div>
                </div>

                {/* Text Description Side */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="text-xs text-gold-400 font-mono tracking-widest uppercase">
                      LIMITED DAWN SPECIAL
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-serif text-gold-gradient font-bold leading-tight">
                      {special.name}
                    </h3>
                    <div className="h-[1px] w-20 bg-gold-400/30 mt-2"></div>
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {special.description}
                  </p>

                  {/* Sommelier Highlight box */}
                  {special.winePairing && (
                    <div className="flex gap-4 p-4 bg-black/60 border border-gold-300/10 rounded-none items-start">
                      <Wine className="w-5 h-5 text-gold-300 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="block text-[10px] text-gold-400 font-mono uppercase tracking-widest">Wine Pairing Curation</span>
                        <p className="text-xs text-gray-400 italic">
                          {special.winePairing}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Special Ingredients tags */}
                  {special.ingredients && (
                    <div className="space-y-1.5">
                      <span className="block text-[10px] text-gray-500 font-mono uppercase tracking-widest">Primary Compounds</span>
                      <div className="flex flex-wrap gap-2">
                        {special.ingredients.map((ing, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] text-gray-400 bg-neutral-900 border border-gold-300/5 px-3 py-1 rounded-none font-sans"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions Row */}
                  <div className="flex items-center gap-6 pt-4">
                    <div className="space-y-0.5">
                      <span className="block text-[10px] text-gray-500 font-mono uppercase tracking-widest">Exclusive Price</span>
                      <span className="text-3xl font-serif text-gold-400 font-bold">₹{special.price}</span>
                    </div>

                    <button
                      onClick={() => handleAddItem(special)}
                      className={`flex-1 px-6 py-3.5 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-500 text-white border-emerald-500 hover:opacity-90'
                          : 'bg-gold-gradient text-black border-gold-400 hover:shadow-[0_0_15px_rgba(204,165,108,0.3)]'
                      }`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" /> Spiced Platter Added!
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" /> Add Special To Order
                          </>
                        )}
                      </span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
