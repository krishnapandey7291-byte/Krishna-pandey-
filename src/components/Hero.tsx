import { motion } from 'motion/react';
import { Sparkles, Calendar, ChevronDown, Award } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image with Dark Vignette & Gold Hue overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920"
          alt="Royal Spice Kitchen"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Dark overlays to ensure text contrast and luxurious feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-radial-luxury opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/90"></div>
      </div>

      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-velvet-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center flex flex-col items-center">
        {/* Award Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-950/40 border border-gold-400/30 rounded-full mb-8 backdrop-blur-sm"
        >
          <Award className="w-4 h-4 text-gold-300" />
          <span className="text-[10px] sm:text-xs font-mono text-gold-200 tracking-[0.2em] uppercase">
            Award-Winning Fine Dining Experience
          </span>
        </motion.div>

        {/* Master Heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="space-y-3"
        >
          <span className="block text-xs sm:text-sm font-mono tracking-[0.4em] text-gold-400 uppercase">
            A COGNIZANCE OF HERITAGE
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif tracking-wide text-gold-gradient-bright font-bold">
            Royal Spice
          </h1>
        </motion.div>

        {/* Divider Design */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: '120px' }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center gap-2 my-6"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gold-400"></div>
          <Sparkles className="w-4 h-4 text-gold-300 shrink-0" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-gold-400"></div>
        </motion.div>

        {/* Description / Philosophy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-xl text-gray-300 font-serif italic max-w-2xl leading-relaxed"
        >
          &ldquo;Indulge in an exquisite culinary saga. Where centuries-old Mughlai and Awadhi spices merge with modern luxury gastronomy.&rdquo;
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
        >
          {/* Main Menu Button */}
          <button
            onClick={() => handleScrollTo('menu')}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-400 text-black font-mono text-sm font-bold tracking-widest uppercase transition-all duration-300 border border-gold-300/40 hover:shadow-[0_0_20px_rgba(204,165,108,0.4)] cursor-pointer"
          >
            Explore Royal Menu
          </button>

          {/* Book Table Button */}
          <button
            onClick={() => handleScrollTo('reservations')}
            className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-gold-400/5 text-gold-300 hover:text-gold-100 font-mono text-sm font-bold tracking-widest uppercase border border-gold-400/40 hover:border-gold-300 transition-all duration-300 cursor-pointer"
          >
            <span className="flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4" />
              Book a Table
            </span>
          </button>
        </motion.div>

        {/* Core Credentials Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-3 gap-4 sm:gap-12 mt-20 pt-8 border-t border-gold-400/10 w-full max-w-3xl"
        >
          <div className="text-center">
            <span className="block text-xl sm:text-3xl font-serif text-gold-300 font-bold">12h</span>
            <span className="block text-[9px] sm:text-xs text-gray-500 uppercase tracking-widest mt-1 font-mono">Slow Cooking</span>
          </div>
          <div className="text-center border-x border-gold-400/10">
            <span className="block text-xl sm:text-3xl font-serif text-gold-300 font-bold">100%</span>
            <span className="block text-[9px] sm:text-xs text-gray-500 uppercase tracking-widest mt-1 font-mono">Artisanal Spices</span>
          </div>
          <div className="text-center">
            <span className="block text-xl sm:text-3xl font-serif text-gold-300 font-bold">3+</span>
            <span className="block text-[9px] sm:text-xs text-gray-500 uppercase tracking-widest mt-1 font-mono">Master Chefs</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={() => handleScrollTo('about')}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 text-gold-400/60 hover:text-gold-300 transition-colors cursor-pointer"
          aria-label="Scroll Down"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </div>
    </section>
  );
}
