import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Facebook, Compass, Award, Send, Check, ChevronUp } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 3000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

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
    <footer className="bg-black border-t border-gold-300/10 pt-20 pb-12 relative overflow-hidden">
      {/* Decorative background light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-32 bg-gold-400/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-gold-400/10">
          
          {/* Col 1: Brand Info (Lg: Col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2 group cursor-pointer text-left" onClick={handleScrollToTop}>
              <div className="relative w-10 h-10 border border-gold-400 flex items-center justify-center rounded-full bg-velvet-950">
                <span className="font-serif text-gold-400 text-lg font-bold">RS</span>
              </div>
              <div>
                <span className="block font-serif text-lg tracking-wider font-bold text-gold-gradient">
                  ROYAL SPICE
                </span>
                <span className="block text-[8px] tracking-[0.25em] text-gold-400 font-mono -mt-1">
                  FINE DINING
                </span>
              </div>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Established in the royal court traditions of ancient India. We curate bespoke gastronomic events that merge complex spice genetics with fine luxury service.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center gap-4">
              {[
                { icon: Instagram, href: 'https://instagram.com/royalspice', label: 'Instagram Chronicle' },
                { icon: Facebook, href: 'https://facebook.com/royalspice', label: 'Facebook Salon' },
                { icon: Compass, href: 'https://tripadvisor.com', label: 'TripAdvisor Acclaim' },
                { icon: Award, href: 'https://michelin.com', label: 'Michelin Star Standard' }
              ].map((soc, i) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={i}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-gold-300/15 flex items-center justify-center text-gray-500 hover:text-gold-300 hover:border-gold-400 transition-all rounded-full hover:bg-gold-950/10"
                    title={soc.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Navigation (Lg: Col-span-2) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="font-serif text-gold-300 text-xs uppercase tracking-[0.2em] font-semibold border-b border-gold-400/10 pb-1.5">
              Chronicles
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-gray-400">
              {['Home', 'About Us', 'Featured Menu', 'Chef\'s Special', 'Reservations'].map((link, idx) => {
                const ids = ['home', 'about', 'menu', 'chefs-special', 'reservations'];
                return (
                  <li key={idx}>
                    <button
                      onClick={() => handleScrollTo(ids[idx])}
                      className="hover:text-gold-300 cursor-pointer transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 3: Gastronomies Categories (Lg: Col-span-2) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="font-serif text-gold-300 text-xs uppercase tracking-[0.2em] font-semibold border-b border-gold-400/10 pb-1.5">
              Gastronomies
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-gray-400">
              {['Gourmet Starters', 'Awadhi Curries', 'Imperial Mains', 'Royal Desserts', 'House Cocktails'].map((menu, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleScrollTo('menu')}
                    className="hover:text-gold-300 cursor-pointer transition-colors"
                  >
                    {menu}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter Subscriber (Lg: Col-span-4) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h4 className="font-serif text-gold-300 text-xs uppercase tracking-[0.2em] font-semibold border-b border-gold-400/10 pb-1.5">
              The Royal Dispatch
            </h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              Subscribe to receive exclusive banquet invitations, private reserve wine releases, and culinary soundbites.
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="sub"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-3 bg-gold-950/30 border border-gold-400/30 text-gold-300 flex items-center gap-2 text-xs font-mono"
                >
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Your email has been dispatched.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex border border-gold-300/20 bg-black max-w-sm rounded-none">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="concierge@luxury.com"
                    className="flex-1 bg-transparent px-3.5 py-2.5 text-xs text-gray-200 outline-none placeholder:text-gray-600 font-sans"
                  />
                  <button
                    type="submit"
                    className="px-4 bg-gold-gradient text-black flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                    title="Subscribe dispatch"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 text-xs text-gray-500 font-mono">
          <p>© {new Date().getFullYear()} ROYAL SPICE FINE DINING. THE ETERNAL SAGA.</p>
          
          <div className="flex items-center gap-6">
            <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo('about'); }} className="hover:text-gold-400 transition-colors">Privacy Charter</a>
            <span>•</span>
            <a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo('contact'); }} className="hover:text-gold-400 transition-colors">Valet Inquiries</a>
          </div>

          <button
            onClick={handleScrollToTop}
            className="p-2.5 bg-neutral-950 hover:bg-neutral-900 border border-gold-400/20 hover:border-gold-300 text-gold-400 hover:text-gold-200 transition-all cursor-pointer flex items-center justify-center rounded-none"
            title="Sovereign Scroll To Top"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
