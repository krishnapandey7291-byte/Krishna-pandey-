import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, Sparkles, Plus, Check } from 'lucide-react';
import { Review } from '../types';
import { REVIEWS } from '../data';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  
  // Guest Book Form state
  const [guestName, setGuestName] = useState('');
  const [guestRole, setGuestRole] = useState('');
  const [guestComment, setGuestComment] = useState('');
  const [guestRating, setGuestRating] = useState(5);
  
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Load reviews on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('royal_spice_reviews');
      if (stored) {
        setReviews([...REVIEWS, ...JSON.parse(stored)]);
      } else {
        setReviews(REVIEWS);
      }
    } catch (e) {
      setReviews(REVIEWS);
    }
  }, []);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestComment.trim()) return;

    const newReview: Review = {
      id: 'usr-' + Math.random().toString(36).substring(2, 9),
      name: guestName,
      role: guestRole.trim() || 'Verified Elite Guest',
      comment: guestComment,
      rating: guestRating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?q=80&w=150` // Placeholder avatar
    };

    const newLocalReviews = [newReview];
    try {
      const existing = localStorage.getItem('royal_spice_reviews');
      const parsed = existing ? JSON.parse(existing) : [];
      localStorage.setItem('royal_spice_reviews', JSON.stringify([newReview, ...parsed]));
    } catch (err) {
      console.error(err);
    }

    setReviews(prev => [...prev, newReview]);
    setSubmitted(true);
    
    // Clear form
    setGuestName('');
    setGuestRole('');
    setGuestComment('');
    setGuestRating(5);

    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 2000);
  };

  const currentReview = reviews[activeIdx] || reviews[0];

  const handleNext = () => {
    setActiveIdx((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-black relative overflow-hidden">
      {/* Decorative Blur light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-velvet-950/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-mono tracking-[0.3em] text-gold-400 uppercase block">
            CRITICAL RECEPTION
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-gold-gradient tracking-wide font-bold">
            Guest Testimonials & Acclaim
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
          </div>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Discover the words of renowned culinary guides, lifestyle critics, and esteemed guests who have crossed our golden thresholds.
          </p>
        </div>

        {/* Carousel & Guest Book Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Testimonial Carousel (Lg: Col-span-7) */}
          <div className="lg:col-span-7 bg-neutral-950 border border-gold-300/10 p-8 sm:p-12 relative flex flex-col justify-between min-h-[400px]">
            {/* Top quote icon */}
            <Quote className="w-12 h-12 text-gold-400/10 absolute top-8 left-8" />

            {reviews.length > 0 && currentReview && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 pt-6"
                >
                  {/* Rating Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < currentReview.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-gray-200 text-lg sm:text-xl font-serif italic leading-relaxed">
                    &ldquo;{currentReview.comment}&rdquo;
                  </p>

                  {/* Profile Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gold-400/10">
                    <img
                      src={currentReview.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150'}
                      alt={currentReview.name}
                      className="w-12 h-12 rounded-full object-cover border border-gold-400/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif text-gold-200 text-base font-bold">{currentReview.name}</h4>
                      <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">{currentReview.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}

            {/* Carousel navigation controls */}
            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gold-400/5 self-end">
              <button
                onClick={handlePrev}
                className="p-2 border border-gold-400/20 text-gold-400 hover:text-gold-200 cursor-pointer hover:bg-gold-400/5 transition-all text-xs font-mono uppercase tracking-widest"
              >
                Prev
              </button>
              <span className="font-mono text-[10px] text-gray-500">
                {activeIdx + 1} / {reviews.length}
              </span>
              <button
                onClick={handleNext}
                className="p-2 border border-gold-400/20 text-gold-400 hover:text-gold-200 cursor-pointer hover:bg-gold-400/5 transition-all text-xs font-mono uppercase tracking-widest"
              >
                Next
              </button>
            </div>
          </div>

          {/* Right Side: Guest Book Sign pad (Lg: Col-span-5) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {!showForm ? (
                <motion.div
                  key="cta"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-gradient-to-br from-neutral-950 to-neutral-900 border border-gold-300/10 p-8 text-center space-y-6"
                >
                  <div className="w-12 h-12 border border-gold-400 rounded-full flex items-center justify-center bg-gold-950/20 text-gold-300 mx-auto">
                    <Quote className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-gold-200">The Royal Guest Book</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Have you dined under our golden crowns? We invite you to memorialize your culinary impressions in our eternal signature guest book.
                  </p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="w-full py-3.5 bg-transparent hover:bg-gold-400/5 text-gold-300 font-mono text-xs font-bold tracking-widest uppercase border border-gold-400/30 hover:border-gold-300 transition-all cursor-pointer"
                  >
                    Sign the Guest Book
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-neutral-950 border border-gold-400/30 p-8 space-y-4 text-left"
                >
                  <div className="flex items-center justify-between border-b border-gold-400/10 pb-2 mb-2">
                    <h3 className="font-serif text-lg text-gold-200">Sign Our Guest Book</h3>
                    <button
                      onClick={() => setShowForm(false)}
                      className="text-xs text-gray-500 hover:text-gold-400"
                    >
                      Cancel
                    </button>
                  </div>

                  {submitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-12 h-12 bg-emerald-950/40 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                        <Check className="w-6 h-6" />
                      </div>
                      <h4 className="font-serif text-gold-200 text-lg">Signature Recorded</h4>
                      <p className="text-xs text-gray-500">Your compliments have been saved to our chronicles.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleAddReview} className="space-y-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g. Lord Harrington"
                          className="w-full bg-black border border-gold-300/10 focus:border-gold-400 text-sm px-3.5 py-2.5 rounded-none outline-none focus:bg-neutral-900 text-gray-200 transition-all"
                        />
                      </div>

                      {/* Role */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider">Occasion / Role</label>
                        <input
                          type="text"
                          value={guestRole}
                          onChange={(e) => setGuestRole(e.target.value)}
                          placeholder="e.g. Anniversary Dinner"
                          className="w-full bg-black border border-gold-300/10 focus:border-gold-400 text-sm px-3.5 py-2.5 rounded-none outline-none focus:bg-neutral-900 text-gray-200 transition-all"
                        />
                      </div>

                      {/* Rating Selection */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider">Acclaim Rating</label>
                        <div className="flex gap-1.5 pt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setGuestRating(star)}
                              className="p-1 cursor-pointer"
                            >
                              <Star
                                className={`w-5 h-5 transition-all ${
                                  star <= guestRating
                                    ? 'text-amber-400 fill-amber-400 scale-105'
                                    : 'text-gray-600 hover:text-amber-400/50'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Comments */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider">Your Experience *</label>
                        <textarea
                          required
                          rows={3}
                          value={guestComment}
                          onChange={(e) => setGuestComment(e.target.value)}
                          placeholder="Share your review of our dishes or service..."
                          className="w-full bg-black border border-gold-300/10 focus:border-gold-400 text-sm px-3.5 py-2.5 rounded-none outline-none focus:bg-neutral-900 text-gray-200 transition-all resize-none font-sans"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full py-3 bg-gold-gradient text-black font-bold uppercase tracking-widest text-xs border border-gold-400/20 hover:shadow-[0_0_15px_rgba(204,165,108,0.2)] cursor-pointer transition-all"
                      >
                        Publish Complimentary Review
                      </button>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
