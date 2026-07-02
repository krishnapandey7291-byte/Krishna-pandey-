import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Phone, Mail, MapPin, Sparkles, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { OPENING_HOURS } from '../data';

export default function ContactSection() {
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSubject, setCallbackSubject] = useState('dining');
  const [callbackSuccess, setCallbackSuccess] = useState(false);

  const handleRequestCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackName.trim() || !callbackPhone.trim()) return;

    // Simulate callback request
    setCallbackSuccess(true);
    setCallbackName('');
    setCallbackPhone('');
    setCallbackSubject('dining');

    setTimeout(() => {
      setCallbackSuccess(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-radial-luxury relative overflow-hidden">
      {/* Decorative Blur light */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-950/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-mono tracking-[0.3em] text-gold-400 uppercase block">
            LOCATION & HOURS
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-gold-gradient tracking-wide font-bold">
            Hours, Location & Concierge
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
          </div>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Plan your visitation. Request an immediate concierge call back for private celebrations, corporate events, or customized culinary curations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Hours & Contacts (Lg: Col-span-5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Opening Hours Card */}
            <div className="bg-neutral-950 border border-gold-300/10 p-6 sm:p-8 space-y-6">
              <h3 className="font-serif text-xl text-gold-200 border-b border-gold-400/10 pb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold-400" />
                <span>The Opening Hours</span>
              </h3>
              
              <div className="space-y-4">
                {OPENING_HOURS.map((hr, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row justify-between sm:items-center py-2.5 border-b border-gold-300/5 last:border-0 font-sans text-xs"
                  >
                    <span className="font-mono text-gold-400 font-bold uppercase tracking-wider mb-1 sm:mb-0">
                      {hr.days}
                    </span>
                    <div className="text-right text-gray-300 font-medium">
                      <p>{hr.lunch} <span className="text-gray-500 text-[10px] uppercase tracking-wider font-mono">(Lunch)</span></p>
                      <p className="mt-0.5">{hr.dinner} <span className="text-gray-500 text-[10px] uppercase tracking-wider font-mono">(Dinner)</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contacts Card */}
            <div className="bg-neutral-950 border border-gold-300/10 p-6 sm:p-8 space-y-6">
              <h3 className="font-serif text-xl text-gold-200 border-b border-gold-400/10 pb-3">
                Direct Inquiries
              </h3>

              <div className="space-y-5 font-sans text-sm">
                
                {/* Phone */}
                <a
                  href="tel:+918744981525"
                  className="flex items-start gap-4 p-3 bg-black hover:bg-gold-950/20 border border-gold-300/5 hover:border-gold-400/20 transition-all text-left group"
                >
                  <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center bg-gold-950/10 text-gold-300 group-hover:border-gold-400 transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-mono">Concierge Line</span>
                    <span className="block text-gray-200 font-bold mt-1 group-hover:text-gold-300 transition-colors">+91 8744981525</span>
                    <span className="block text-[10px] text-emerald-400 mt-0.5">● Available for instant booking assistance</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/918744981525"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-3 bg-black hover:bg-gold-950/20 border border-gold-300/5 hover:border-gold-400/20 transition-all text-left group"
                >
                  <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center bg-gold-950/10 text-gold-300 group-hover:border-gold-400 transition-colors shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-mono">WhatsApp Concierge</span>
                    <span className="block text-gray-200 font-bold mt-1 group-hover:text-gold-300 transition-colors">+91 8744981525</span>
                    <span className="block text-[10px] text-gold-400/70 mt-0.5">● Chat directly with our host team</span>
                  </div>
                </a>

                {/* Mail */}
                <a
                  href="mailto:krishnapandey7291@gmail.com"
                  className="flex items-start gap-4 p-3 bg-black hover:bg-gold-950/20 border border-gold-300/5 hover:border-gold-400/20 transition-all text-left group"
                >
                  <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center bg-gold-950/10 text-gold-300 group-hover:border-gold-400 transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-mono">Electronic Mail</span>
                    <span className="block text-gray-200 font-bold mt-1 group-hover:text-gold-300 transition-colors">krishnapandey7291@gmail.com</span>
                    <span className="block text-[10px] text-gray-500 mt-0.5">Replies compiled within 4 royal hours</span>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4 p-3 bg-black border border-gold-300/5 text-left">
                  <div className="w-10 h-10 border border-gold-400/30 flex items-center justify-center bg-gold-950/10 text-gold-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-mono">The Court Address</span>
                    <span className="block text-gray-200 font-bold mt-1">
                      777 Saffron Boulevard, Gold Coast District, NY 10007
                    </span>
                    <span className="block text-[10px] text-gold-400/70 mt-0.5">Complimentary valet placement included</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Placeholder & Callback Request (Lg: Col-span-7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Google Maps Stylized Custom Vector Placeholder */}
            <div className="bg-neutral-950 border border-gold-300/10 p-4 shadow-2xl relative overflow-hidden group">
              <div className="aspect-[16/10] bg-black relative border border-gold-400/10 overflow-hidden flex items-center justify-center">
                
                {/* Decorative Canvas styling of a map */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ab7537_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Grid Interlocking Roads lines */}
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gold-300/15"></div>
                <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gold-300/10"></div>
                <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gold-300/10 font-mono text-[9px] text-gray-600 pl-4">SAFFRON BOULEVARD</div>
                <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gold-300/15"></div>
                <div className="absolute left-1/4 top-0 h-full w-[1px] bg-gold-300/10 font-mono text-[9px] text-gray-600 pt-4 -rotate-90 origin-top-left">GOLD STREET</div>
                <div className="absolute left-3/4 top-0 h-full w-[1px] bg-gold-300/10"></div>

                {/* Highlight Circle for Restaurant */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-dashed border-gold-400/20 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gold-950/20 border border-gold-400/30 rounded-full pointer-events-none"></div>

                {/* Pinpoint */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center flex flex-col items-center">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="relative"
                  >
                    <MapPin className="w-8 h-8 text-gold-400 fill-black drop-shadow-[0_0_10px_rgba(171,117,55,0.6)]" />
                    <span className="absolute top-1.5 left-2 w-4 h-4 bg-gold-400 rounded-full animate-ping pointer-events-none opacity-40"></span>
                  </motion.div>
                  <span className="block text-[8px] tracking-widest font-mono text-gold-400 uppercase bg-black border border-gold-400/40 px-2 py-0.5 mt-2 whitespace-nowrap shadow-lg">
                    ROYAL SPICE
                  </span>
                </div>

                {/* Corner Coordinates text */}
                <div className="absolute bottom-3 left-4 font-mono text-[9px] text-gray-600">
                  LAT: 40.7128° N | LON: 74.0060° W
                </div>
                <div className="absolute top-3 right-4 font-mono text-[9px] text-gold-400/50 flex items-center gap-1">
                  <span>STYLIZED RADAR GPS</span>
                </div>

                {/* Real Navigation Anchor */}
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 bg-black/80 border border-gold-400/30 hover:border-gold-300 text-gold-400 hover:text-gold-100 text-[10px] font-mono tracking-wider uppercase px-3 py-1.5 transition-all"
                >
                  Open in Google Maps
                </a>

              </div>
            </div>

            {/* Quick Callback Request */}
            <div className="bg-neutral-950 border border-gold-300/10 p-6 sm:p-8 space-y-6">
              <div className="border-b border-gold-400/10 pb-2">
                <h3 className="font-serif text-lg text-gold-200">Request Concierge Call Back</h3>
                <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mt-1">For Private Affairs & Inquiries</p>
              </div>

              <AnimatePresence mode="wait">
                {callbackSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="w-12 h-12 bg-emerald-950/40 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="font-serif text-gold-200 text-lg">Inquiry Scheduled</h4>
                    <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto font-sans">
                      A lead reservation officer will place a phone call back to you within 15 minutes to coordinate your arrangements.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleRequestCallback} className="space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={callbackName}
                          onChange={(e) => setCallbackName(e.target.value)}
                          placeholder="e.g. Sterling Archer"
                          className="w-full bg-black border border-gold-300/10 focus:border-gold-400 text-sm px-3.5 py-2 rounded-none outline-none focus:bg-neutral-900 text-gray-200 transition-all font-sans"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider">Phone Line *</label>
                        <input
                          type="tel"
                          required
                          value={callbackPhone}
                          onChange={(e) => setCallbackPhone(e.target.value)}
                          placeholder="e.g. +1 (555) 000-0000"
                          className="w-full bg-black border border-gold-300/10 focus:border-gold-400 text-sm px-3.5 py-2 rounded-none outline-none focus:bg-neutral-900 text-gray-200 transition-all font-sans"
                        />
                      </div>

                    </div>

                    {/* Inquiry subject select */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider">Arrangement Subject</label>
                      <select
                        value={callbackSubject}
                        onChange={(e) => setCallbackSubject(e.target.value)}
                        className="w-full bg-black border border-gold-300/10 focus:border-gold-400 text-sm px-3.5 py-2 rounded-none outline-none focus:bg-neutral-900 text-gray-200 transition-all font-sans cursor-pointer appearance-none"
                      >
                        <option value="dining">Grand Salon Table Booking Coordinator</option>
                        <option value="event">Private Sovereign Hall Caterings (Private Event)</option>
                        <option value="cellar">Master Sommelier Private Cellar Inquiries</option>
                        <option value="press">Sponsorship & Gastronomy Press Acclaim</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gold-gradient text-black font-bold uppercase tracking-widest text-xs border border-gold-400/20 hover:shadow-[0_0_15px_rgba(204,165,108,0.2)] cursor-pointer transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Instant Callback</span>
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
