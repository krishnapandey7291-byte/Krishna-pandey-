import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Calendar, Phone, Trash2, Plus, Minus, MessageSquareQuote } from 'lucide-react';
import { MenuItem } from '../types';

interface NavbarProps {
  cart: { item: MenuItem; quantity: number }[];
  onUpdateCartQuantity: (id: string, delta: number) => void;
  onRemoveFromCart: (id: string) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

export default function Navbar({
  cart,
  onUpdateCartQuantity,
  onRemoveFromCart,
  cartOpen,
  setCartOpen
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalPrice = cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;
    
    let message = `👑 *ROYAL SPICE ORDER* 👑\n\n`;
    message += `Greetings Royal Spice, I would like to place an order for the following gourmet items:\n\n`;
    
    cart.forEach(cartItem => {
      message += `▪️ *${cartItem.quantity}x* ${cartItem.item.name} (₹${cartItem.item.price * cartItem.quantity})\n`;
    });
    
    message += `\n💵 *Total Amount:* ₹${totalPrice}\n`;
    message += `📝 *Request:* Please confirm the preparation time and payment instructions.\n\n`;
    message += `_Sent via Royal Spice Digital Butler_`;
    
    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/1234567890?text=${encodedText}`, '_blank');
  };

  const navLinks = [
    { name: 'About', target: 'about' },
    { name: 'Menu', target: 'menu' },
    { name: 'Chef\'s Special', target: 'chefs-special' },
    { name: 'Gallery', target: 'gallery' },
    { name: 'Reviews', target: 'reviews' },
    { name: 'Reservations', target: 'reservations' },
    { name: 'Contact', target: 'contact' }
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/95 backdrop-blur-md border-b border-gold-300/10 py-4 shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group cursor-pointer text-left"
          >
            <div className="relative w-10 h-10 border border-gold-400 flex items-center justify-center rounded-full bg-velvet-950 group-hover:scale-105 transition-transform">
              <span className="font-serif text-gold-400 text-lg font-bold">RS</span>
              <div className="absolute inset-0 rounded-full border border-gold-300/30 scale-110 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div>
              <span className="block font-serif text-lg tracking-wider font-bold text-gold-gradient group-hover:opacity-80 transition-opacity">
                ROYAL SPICE
              </span>
              <span className="block text-[8px] tracking-[0.25em] text-gold-400 font-mono -mt-1">
                FINE DINING
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleScrollTo(link.target)}
                className="text-sm font-medium text-gray-400 hover:text-gold-300 tracking-wider transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Quick Actions (Cart & Reservation Call) */}
          <div className="flex items-center gap-4">
            {/* Quick Order Cart Icon */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 text-gray-400 hover:text-gold-400 border border-transparent hover:border-gold-300/20 rounded-full hover:bg-gold-950/20 transition-all cursor-pointer"
              title="View Gourmet Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-velvet-500 text-gold-100 text-[10px] font-bold rounded-full flex items-center justify-center border border-gold-400/50"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>

            {/* Quick Call */}
            <a
              href="tel:+1234567890"
              className="hidden sm:flex items-center gap-1.5 p-2 text-xs text-gold-300 hover:text-gold-100 border border-gold-300/30 hover:border-gold-400 rounded-full px-4 hover:bg-gold-500/10 transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Now</span>
            </a>

            {/* Book Table Button (Desktop) */}
            <button
              onClick={() => handleScrollTo('reservations')}
              className="hidden md:flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-none border border-gold-300/50 hover:shadow-[0_0_15px_rgba(204,165,108,0.3)] transition-all duration-300 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-gold-400 lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Side Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-45"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-[280px] sm:w-[320px] bg-neutral-950 border-l border-gold-400/20 p-8 pt-24 z-48 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="text-gold-400 font-mono text-xs tracking-widest uppercase border-b border-gold-400/10 pb-2">
                  NAVIGATION
                </div>
                <div className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <button
                      key={link.name}
                      onClick={() => handleScrollTo(link.target)}
                      className="text-left text-lg font-serif text-gray-300 hover:text-gold-400 tracking-wide transition-colors cursor-pointer"
                    >
                      {link.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-gold-400/10">
                <a
                  href="tel:+1234567890"
                  className="flex items-center justify-center gap-2 w-full border border-gold-400/30 text-gold-400 hover:text-gold-100 p-3 text-sm font-semibold hover:bg-gold-400/10 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call to Order
                </a>
                <button
                  onClick={() => handleScrollTo('reservations')}
                  className="flex items-center justify-center gap-2 w-full bg-gold-gradient text-black p-3 text-sm font-bold tracking-wider uppercase hover:opacity-90 transition-opacity"
                >
                  <Calendar className="w-4 h-4" />
                  Book Table Live
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Gourmet Shopping/Ordering Cart Sidebar */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black z-49"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-[360px] max-w-full bg-neutral-950 border-l border-gold-400/20 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-gold-400/10 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg text-gold-300">Gourmet Order</h3>
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">WhatsApp Butler Prep</p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1 text-gray-400 hover:text-gold-400 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-4">
                    <div className="w-16 h-16 border border-dashed border-gold-400/20 rounded-full flex items-center justify-center mb-4 text-gold-400/30">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <h4 className="font-serif text-base text-gray-400">Your platter is empty</h4>
                    <p className="text-xs text-gray-500 max-w-[200px] mt-2">
                      Browse our luxury menu and add fine delicacies to compile your royal order.
                    </p>
                  </div>
                ) : (
                  cart.map((cartItem) => (
                    <div
                      key={cartItem.item.id}
                      className="flex gap-4 p-3 bg-neutral-900 border border-gold-300/5 rounded-none"
                    >
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        className="w-16 h-16 object-cover border border-gold-400/10"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-medium text-gray-200 line-clamp-1">
                            {cartItem.item.name}
                          </h4>
                          <p className="text-xs text-gold-400 font-mono mt-0.5">
                            ₹{cartItem.item.price} each
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-gold-300/20 rounded-none bg-black">
                            <button
                              onClick={() => onUpdateCartQuantity(cartItem.item.id, -1)}
                              className="p-1 text-gray-400 hover:text-gold-400"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-mono font-bold text-gold-300">
                              {cartItem.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateCartQuantity(cartItem.item.id, 1)}
                              className="p-1 text-gray-400 hover:text-gold-400"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemoveFromCart(cartItem.item.id)}
                            className="text-gray-500 hover:text-velvet-400 transition-colors p-1"
                            title="Remove delicacy"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Summary and Order Button */}
              {cart.length > 0 && (
                <div className="p-6 bg-neutral-900 border-t border-gold-400/20 space-y-4">
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between text-gray-400">
                      <span>Delicacies Subtotal</span>
                      <span>₹{totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Luxury Butler Fee</span>
                      <span className="text-gold-400 uppercase font-bold">Complimentary</span>
                    </div>
                    <div className="border-t border-gold-400/10 my-2 pt-2 flex justify-between text-base font-serif font-bold text-gold-300">
                      <span>Royal Total</span>
                      <span>₹{totalPrice}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleWhatsAppOrder}
                    className="w-full bg-gold-gradient text-black font-bold uppercase tracking-widest text-xs py-3 rounded-none border border-gold-400/50 hover:shadow-[0_0_15px_rgba(204,165,108,0.4)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Send Order via WhatsApp</span>
                  </button>
                  <p className="text-[10px] text-center text-gray-500 italic">
                    Pressing above opens WhatsApp with your prefilled order summary instantly.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
