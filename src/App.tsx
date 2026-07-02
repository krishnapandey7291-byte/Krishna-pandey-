import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import MenuSection from './components/MenuSection';
import ChefsSpecial from './components/ChefsSpecial';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import ReservationSection from './components/ReservationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { MenuItem } from './types';

export default function App() {
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToOrder = (item: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.item.id === item.id);
      if (existing) {
        return prevCart.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
    // Open cart drawer so user can see it has been added
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((c) => {
          if (c.item.id === id) {
            const nextQty = c.quantity + delta;
            return { ...c, quantity: nextQty };
          }
          return c;
        })
        .filter((c) => c.quantity > 0);
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((c) => c.item.id !== id));
  };

  return (
    <div className="relative min-h-screen bg-black font-sans text-gray-200 antialiased overflow-x-hidden selection:bg-gold-500 selection:text-black">
      {/* Golden Grain Ambient Noise / Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.015] bg-[radial-gradient(#ab7537_1px,transparent_1px)] [background-size:24px_24px]"></div>

      {/* Luxury sticky Header Navbar */}
      <Navbar
        cart={cart}
        onUpdateCartQuantity={handleUpdateCartQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Us Story Section */}
        <AboutUs />

        {/* Featured Menu Grid with Details modals */}
        <MenuSection onAddToOrder={handleAddToOrder} cart={cart} />

        {/* Curated Chef's Specials Showcase */}
        <ChefsSpecial onAddToOrder={handleAddToOrder} />

        {/* Gallery Bento Grid with Lightbox */}
        <GallerySection />

        {/* Acclaim, Critics & Local Guest Book */}
        <ReviewsSection />

        {/* Live Reservation Form & Bookings Ticket ledger */}
        <ReservationSection />

        {/* Hours Table, Contacts & Styled Vector Radar Map */}
        <ContactSection />
      </main>

      {/* Complete Branded Footer */}
      <Footer />
    </div>
  );
}
