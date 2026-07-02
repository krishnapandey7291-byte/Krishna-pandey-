import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Shield, Clock, Heart, Trash2, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import { Reservation } from '../types';

export default function ReservationSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [tableType, setTableType] = useState<'window' | 'booth' | 'grand-hall' | 'vip-lounge'>('grand-hall');
  const [notes, setNotes] = useState('');
  
  const [bookings, setBookings] = useState<Reservation[]>([]);
  const [successBooking, setSuccessBooking] = useState<Reservation | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Load Bookings from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('royal_spice_bookings');
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error parsing bookings', e);
    }
  }, []);

  // Save Bookings to LocalStorage
  const saveBookings = (newBookings: Reservation[]) => {
    setBookings(newBookings);
    try {
      localStorage.setItem('royal_spice_bookings', JSON.stringify(newBookings));
    } catch (e) {
      console.error('Error saving bookings', e);
    }
  };

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!name.trim()) tempErrors.name = 'Full name is required';
    if (!email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (phone.length < 8) {
      tempErrors.phone = 'Please provide a valid phone number';
    }
    if (!date) tempErrors.date = 'Reservation date is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleBookTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate random code & id
    const code = 'RS-' + Math.floor(1000 + Math.random() * 9000) + '-' + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const newReservation: Reservation = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      phone,
      date,
      time,
      guests,
      tableType,
      notes,
      status: 'confirmed',
      code
    };

    const updatedBookings = [newReservation, ...bookings];
    saveBookings(updatedBookings);
    setSuccessBooking(newReservation);

    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setTime('19:00');
    setGuests(2);
    setTableType('grand-hall');
    setNotes('');
  };

  const handleCancelBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    saveBookings(updated);
  };

  const tableTypeLabels = {
    window: 'Imperial Window Seat (City Scape)',
    booth: 'Private Cozy Crimson Velvet Booth',
    'grand-hall': 'The Grand Gold Hall Pavilion',
    'vip-lounge': 'The Sandalwood Executive VIP Lounge'
  };

  // Min Date set to today
  const todayString = new Date().toISOString().split('T')[0];

  return (
    <section id="reservations" className="py-24 sm:py-32 bg-radial-luxury relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gold-950/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs sm:text-sm font-mono tracking-[0.3em] text-gold-400 uppercase block">
            LIVE TABLE BOOKINGS
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-gold-gradient tracking-wide font-bold">
            Reserve Your Culinary Court
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <div className="h-[1px] w-12 bg-gold-400/30"></div>
          </div>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Ensure your exclusive placement. Select your ideal dining chamber and reserve a table instantly. Complete details are tracked live below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Reservation Form (Lg: Col-span-7) */}
          <div className="lg:col-span-7 bg-black/80 border border-gold-300/10 p-6 sm:p-10 shadow-2xl">
            <div className="mb-8 border-b border-gold-400/10 pb-4">
              <h3 className="font-serif text-xl sm:text-2xl text-gold-200">Table Reservation Porter</h3>
              <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mt-1">Instant Royal Confirmation</p>
            </div>

            <form onSubmit={handleBookTable} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter guest name"
                    className={`w-full bg-neutral-950 border ${
                      errors.name ? 'border-velvet-500' : 'border-gold-300/25 focus:border-gold-400'
                    } text-gray-200 text-sm px-4 py-3 rounded-none outline-none focus:bg-neutral-900 transition-all font-sans`}
                  />
                  {errors.name && <p className="text-xs text-velvet-400 font-mono mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Email Address *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@luxury.com"
                    className={`w-full bg-neutral-950 border ${
                      errors.email ? 'border-velvet-500' : 'border-gold-300/25 focus:border-gold-400'
                    } text-gray-200 text-sm px-4 py-3 rounded-none outline-none focus:bg-neutral-900 transition-all font-sans`}
                  />
                  {errors.email && <p className="text-xs text-velvet-400 font-mono mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Phone Number *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className={`w-full bg-neutral-950 border ${
                      errors.phone ? 'border-velvet-500' : 'border-gold-300/25 focus:border-gold-400'
                    } text-gray-200 text-sm px-4 py-3 rounded-none outline-none focus:bg-neutral-900 transition-all font-sans`}
                  />
                  {errors.phone && <p className="text-xs text-velvet-400 font-mono mt-1">{errors.phone}</p>}
                </div>

                {/* Guests count */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Number of Guests</label>
                  <div className="relative">
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-neutral-950 border border-gold-300/25 focus:border-gold-400 text-gray-200 text-sm px-4 py-3 rounded-none outline-none focus:bg-neutral-900 transition-all font-sans appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest Platter' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gold-400">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Preferred Date *</label>
                  <input
                    type="date"
                    min={todayString}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`w-full bg-neutral-950 border ${
                      errors.date ? 'border-velvet-500' : 'border-gold-300/25 focus:border-gold-400'
                    } text-gray-200 text-sm px-4 py-3 rounded-none outline-none focus:bg-neutral-900 transition-all font-sans cursor-pointer`}
                  />
                  {errors.date && <p className="text-xs text-velvet-400 font-mono mt-1">{errors.date}</p>}
                </div>

                {/* Time */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Dinner Hour</label>
                  <div className="relative">
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-neutral-950 border border-gold-300/25 focus:border-gold-400 text-gray-200 text-sm px-4 py-3 rounded-none outline-none focus:bg-neutral-900 transition-all font-sans appearance-none cursor-pointer"
                    >
                      {['12:00', '13:00', '14:00', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'].map((t) => {
                        const isLunch = Number(t.split(':')[0]) < 17;
                        return (
                          <option key={t} value={t}>
                            {t} {isLunch ? 'PM (Lunch)' : 'PM (Dinner)'}
                          </option>
                        );
                      })}
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gold-400">
                      <Clock className="w-4 h-4" />
                    </div>
                  </div>
                </div>

              </div>

              {/* Table selection */}
              <div className="space-y-2 text-left">
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Select Imperial Pavilion</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: 'grand-hall', label: 'Grand Gold Hall', desc: 'Main lively court with classical sitar acoustic', icon: Sparkles },
                    { id: 'booth', label: 'Crimson Velvet Booth', desc: 'Intimate secluded spaces for cozy privacy', icon: Heart },
                    { id: 'window', label: 'Imperial Window Seat', desc: 'Overlooking spectacular panoramic horizons', icon: MapPin },
                    { id: 'vip-lounge', label: 'Executive VIP Lounge', desc: 'Luxury sandalwood smoking, premium service', icon: Shield }
                  ].map((chamber) => {
                    const SelectedIcon = chamber.icon;
                    const isSelected = tableType === chamber.id;
                    return (
                      <div
                        key={chamber.id}
                        onClick={() => setTableType(chamber.id as any)}
                        className={`p-4 border text-left cursor-pointer transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-gold-400/5 border-gold-400 shadow-[0_0_10px_rgba(204,165,108,0.15)]'
                            : 'bg-neutral-950 border-gold-300/10 hover:border-gold-300/30'
                        }`}
                      >
                        <SelectedIcon className={`w-5 h-5 shrink-0 mt-0.5 ${isSelected ? 'text-gold-300' : 'text-gray-500'}`} />
                        <div>
                          <span className={`block text-xs font-semibold ${isSelected ? 'text-gold-300' : 'text-gray-300'}`}>
                            {chamber.label}
                          </span>
                          <span className="block text-[10px] text-gray-500 mt-0.5 leading-relaxed font-sans">
                            {chamber.desc}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Special instructions */}
              <div className="space-y-1.5 text-left">
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest">Special Celebratory Requests</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anniversaries, specific dietary needs, custom flower bouquets, or wine cellar preferences..."
                  rows={3}
                  className="w-full bg-neutral-950 border border-gold-300/25 focus:border-gold-400 text-gray-200 text-sm px-4 py-3 rounded-none outline-none focus:bg-neutral-900 transition-all font-sans resize-none"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-gold-gradient text-black font-bold uppercase tracking-widest text-sm py-4 rounded-none border border-gold-400/40 hover:shadow-[0_0_20px_rgba(204,165,108,0.4)] cursor-pointer transition-all duration-300"
              >
                Place Live Reservation
              </button>
            </form>
          </div>

          {/* Active Ledger List (Lg: Col-span-5) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Guide Info */}
            <div className="bg-neutral-950 border border-gold-300/10 p-6 sm:p-8 space-y-4">
              <h4 className="font-serif text-lg text-gold-300 border-b border-gold-400/10 pb-2">The Dining Mandate</h4>
              <ul className="space-y-3 font-sans text-xs text-gray-400 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-gold-400 font-mono">✦</span>
                  <span>We preserve reserved tables for exactly <strong>20 minutes</strong> from scheduled arrival before release.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold-400 font-mono">✦</span>
                  <span>Elegant formal/smart attire is recommended to preserve our elite grand salon atmosphere.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold-400 font-mono">✦</span>
                  <span>Specific window chambers and VIP lounges are subject to chef availability but strictly prioritized.</span>
                </li>
              </ul>
            </div>

            {/* Active Ledger Box */}
            <div className="bg-neutral-950 border border-gold-300/10 p-6 sm:p-8 space-y-6">
              <div className="border-b border-gold-400/10 pb-2 flex items-center justify-between">
                <h4 className="font-serif text-lg text-gold-300">Active Reservations</h4>
                <span className="font-mono text-[9px] bg-gold-950/40 border border-gold-400/20 px-2 py-0.5 text-gold-300 uppercase">
                  {bookings.length} Registered
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="text-center py-10 font-sans">
                  <p className="text-gray-500 text-sm">No registered reservations found.</p>
                  <p className="text-gray-600 text-[11px] mt-1 italic">
                    Reserve a table to see details and manage placement here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="p-4 bg-black border border-gold-300/10 relative group"
                    >
                      {/* Ticket Stamp Header */}
                      <div className="flex items-center justify-between border-b border-gold-400/10 pb-2 mb-3">
                        <span className="text-[10px] text-gold-400 font-mono uppercase tracking-widest">
                          {booking.code}
                        </span>
                        <span className="text-[9px] text-emerald-400 font-mono uppercase tracking-widest bg-emerald-950/20 px-2 py-0.5">
                          Confirmed
                        </span>
                      </div>

                      {/* Ticket Details */}
                      <div className="space-y-1.5 text-xs text-gray-300 font-sans">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Lead Guest</span>
                          <span className="font-medium">{booking.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Date & Hour</span>
                          <span className="font-medium">{booking.date} • {booking.time} PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Attendance</span>
                          <span className="font-medium">{booking.guests} Planners</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Chamber</span>
                          <span className="text-gold-300 font-mono text-[10px]">{booking.tableType.toUpperCase()}</span>
                        </div>
                      </div>

                      {/* Actions Footer / Delete */}
                      <div className="mt-4 pt-3 border-t border-gold-400/10 flex justify-end">
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="text-[10px] text-gray-500 hover:text-velvet-400 flex items-center gap-1 cursor-pointer transition-colors font-mono uppercase tracking-wider"
                          title="Release placement"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Cancel Table</span>
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Live Success Confirmation Popup */}
        <AnimatePresence>
          {successBooking && (
            <>
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                onClick={() => setSuccessBooking(null)}
                className="fixed inset-0 bg-black z-[100] backdrop-blur-sm"
              />

              {/* Ticket Pop Box */}
              <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-neutral-950 border border-gold-400/50 max-w-md w-full shadow-2xl relative p-8 text-center"
                >
                  <div className="w-16 h-16 border border-gold-400 rounded-full flex items-center justify-center bg-gold-950/30 text-gold-400 mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <span className="block text-xs font-mono tracking-[0.25em] text-gold-400 uppercase mb-1">
                    RESERVATION SECURED
                  </span>
                  <h3 className="font-serif text-3xl text-gold-gradient font-bold mb-2">
                    Welcome to the Court
                  </h3>
                  
                  <div className="h-[1px] w-20 bg-gold-400/30 mx-auto my-4"></div>

                  <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto mb-6">
                    Esteemed <strong className="text-gold-200">{successBooking.name}</strong>, your table at <span className="text-gold-300 font-mono">{tableTypeLabels[successBooking.tableType]}</span> has been confirmed. A concierge will attend to your phone details shortly.
                  </p>

                  {/* Golden Ticket Code Display */}
                  <div className="bg-gold-950/30 border border-gold-400/30 py-4 px-6 rounded-none mb-6">
                    <span className="block text-[9px] text-gray-500 font-mono tracking-widest uppercase mb-1">Royal Entry Code</span>
                    <span className="font-mono text-xl text-gold-300 tracking-widest font-bold">
                      {successBooking.code}
                    </span>
                  </div>

                  <button
                    onClick={() => setSuccessBooking(null)}
                    className="w-full bg-gold-gradient text-black font-bold uppercase tracking-widest text-xs py-3 rounded-none border border-gold-400/30 hover:opacity-90 cursor-pointer"
                  >
                    Enter Royal Spice
                  </button>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
