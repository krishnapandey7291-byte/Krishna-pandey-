import { motion } from 'motion/react';
import { UtensilsCrossed, Flame, Sparkles, Award } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-radial-luxury relative overflow-hidden">
      {/* Absolute Ambient Highlights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-velvet-800/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Elegant Storytelling */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="block text-xs sm:text-sm font-mono tracking-[0.3em] text-gold-400 uppercase">
                THE SAGA OF FLAVOR
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif tracking-wide text-gold-gradient font-bold">
                Centuries of Heritage, Crafted for the Modern Elite
              </h2>
              <div className="h-[1px] w-24 bg-gradient-to-r from-gold-400 to-transparent"></div>
            </div>

            <p className="text-gray-300 font-sans leading-relaxed text-base sm:text-lg">
              Born from a legacy of royal kitchens, <strong className="text-gold-300">Royal Spice</strong> represents the pinnacle of ancient Mughlai, Awadhi, and North Indian culinary traditions. We respect the sacred alchemy of fire, clay, and hand-milled spices to elevate every dish into a fine-art masterpiece.
            </p>

            <p className="text-gray-400 font-sans leading-relaxed text-sm sm:text-base">
              Every cardamon pod is hand-selected; our lentils simmer for no less than thirty-six hours on wood-embers, and our signature lamb raan is slow-smoked with premium sandalwood oil. We pair these timeless recipes with a dark, velvet crimson dining room that speaks to the true connoisseurs of luxury.
            </p>

            {/* Three Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              
              <motion.div
                whileHover={{ y: -5 }}
                className="p-5 bg-black/40 border border-gold-300/10 hover:border-gold-400/30 transition-all rounded-none text-left"
              >
                <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center bg-gold-950/20 text-gold-300 mb-4">
                  <Flame className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-gold-200 text-base font-semibold mb-1">Authentic Tandoor</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  Real organic clay oven roasting using slow applewood heat.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-5 bg-black/40 border border-gold-300/10 hover:border-gold-400/30 transition-all rounded-none text-left"
              >
                <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center bg-gold-950/20 text-gold-300 mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-gold-200 text-base font-semibold mb-1">Secret Elixirs</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  Spices brought from private estates in Kashmir and Kerala.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-5 bg-black/40 border border-gold-300/10 hover:border-gold-400/30 transition-all rounded-none text-left"
              >
                <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center bg-gold-950/20 text-gold-300 mb-4">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-gold-200 text-base font-semibold mb-1">Michelin Caliber</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  Under the stewardship of award-winning culinary masters.
                </p>
              </motion.div>

            </div>
          </div>

          {/* Right Column: High-End Dual Image Overlay */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex items-center justify-center">
            {/* Background gold frames */}
            <div className="absolute inset-0 border border-gold-300/10 scale-95 pointer-events-none"></div>
            
            {/* Image 1 (Main bottom-left) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-4/5 aspect-[3/4] border border-gold-400/20 shadow-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800"
                alt="Royal Spice Gold Room"
                className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-gold-400 uppercase">
                <UtensilsCrossed className="w-3 h-3" />
                <span>The Grand Salon</span>
              </div>
            </motion.div>

            {/* Image 2 (Floating top-right) */}
            <motion.div
              initial={{ opacity: 0, y: 40, x: 30 }}
              whileInView={{ opacity: 1, y: 0, x: 10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute right-0 bottom-[-40px] w-1/2 aspect-[1/1] border-2 border-gold-400 shadow-2xl overflow-hidden bg-black hidden sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800"
                alt="Royal Spice Plating"
                className="w-full h-full object-cover filter brightness-110 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20"></div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
