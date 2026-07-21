import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, MessageSquare, Send, ShieldAlert } from 'lucide-react';

export default function ContactUs() {
  const [name, setName] = useState('Devon Carter');
  const [email, setEmail] = useState('devon.carter@devshop.io');
  const [subject, setSubject] = useState('Blueprint Customization Request');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending packet
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setMessage('');
      setTimeout(() => setSuccess(false), 4000);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-6xl px-4 py-8 sm:px-8 space-y-10 text-left"
    >
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-white">Quantum Comms</h1>
        <p className="text-sm text-gray-400 max-w-xl font-sans">
          Inquire about enterprise workspace licensing, bulk keyboard assemblies, custom switches, or shipping escrows.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Contact Form Left Column */}
        <div className="lg:col-span-7 rounded-3xl glass-panel p-6 border border-white/10 relative overflow-hidden">
          
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-mono">YOUR ID NAME</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl glass-input px-4 py-3 text-sm"
                  placeholder="e.g. Satoshi Nakamoto"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-mono">DECRYPTED EMAIL</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl glass-input px-4 py-3 text-sm"
                  placeholder="e.g. user@domain.io"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-mono">SUBJECT PACKET</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl glass-input px-4 py-3 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-mono">ENCRYPTED MESSAGE CONTENT</label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl glass-input px-4 py-3 text-sm resize-none"
                placeholder="Query message here..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan py-4 font-semibold text-white shadow-lg shadow-brand-purple/20 transition-all flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Broadcast Signal</span>
                </>
              )}
            </motion.button>
          </form>

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-x-6 bottom-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-xs text-emerald-400 font-semibold text-center"
              >
                Signal broadcasted successfully! Quantum verification node confirmed. Our team will decrypt in 1-2 hours.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info & Futuristic SVG Cyber-Map Right Column */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          
          {/* Support Credentials cards */}
          <div className="rounded-2xl bg-white/5 border border-white/5 p-5 space-y-4 font-sans">
            <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Active Listening Posts</h3>
            
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4.5 w-4.5 text-brand-cyan" />
                <span>384 Sand Hill Road, Building 4, Menlo Park, CA 94025</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4.5 w-4.5 text-brand-purple" />
                <span className="font-mono text-xs">intercept@devshop.io</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageSquare className="h-4.5 w-4.5 text-brand-pink" />
                <span>Secure Slack Link: devshop.slack.com</span>
              </div>
            </div>
          </div>

          {/* Interactive cyber-grid SVG Map representation */}
          <div className="rounded-3xl bg-slate-950 border border-white/5 p-4 aspect-square max-w-[320px] mx-auto lg:max-w-none lg:w-full flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/5 to-transparent opacity-50 pointer-events-none" />
            
            <div className="flex justify-between items-center text-xs font-mono text-gray-600">
              <span>COORDINATES: 37.4220° N, 122.0841° W</span>
              <span className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
                <span className="text-[10px] text-brand-cyan font-semibold">SIGNAL LIVE</span>
              </span>
            </div>

            {/* Simulated Cyber-grid drawing */}
            <div className="flex-1 flex items-center justify-center py-4 relative">
              <svg className="w-full h-full max-h-[180px] text-gray-800" viewBox="0 0 100 100" fill="none">
                {/* Geolocation grids */}
                <line x1="0" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="0.15" strokeDasharray="1 1" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.15" strokeDasharray="1 1" />
                <line x1="0" y1="80" x2="100" y2="80" stroke="currentColor" strokeWidth="0.15" strokeDasharray="1 1" />
                
                <line x1="20" y1="0" x2="20" y2="100" stroke="currentColor" strokeWidth="0.15" strokeDasharray="1 1" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.15" strokeDasharray="1 1" />
                <line x1="80" y1="0" x2="80" y2="100" stroke="currentColor" strokeWidth="0.15" strokeDasharray="1 1" />

                {/* Abstract road paths */}
                <path d="M10 30 Q 50 60 90 20" stroke="#334155" strokeWidth="1" strokeLinecap="round" />
                <path d="M20 90 L 80 10" stroke="#334155" strokeWidth="0.8" strokeLinecap="round" />
                <path d="M50 0 L 50 100" stroke="#475569" strokeWidth="1.2" strokeLinecap="round" />

                {/* Geolocation Marker Signal */}
                <motion.g
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <circle cx="50" cy="50" r="4" fill="url(#neonGradient)" />
                  <circle cx="50" cy="50" r="10" stroke="#8b5cf6" strokeWidth="0.5" strokeDasharray="1 2" />
                  <circle cx="50" cy="50" r="16" stroke="#06b6d4" strokeWidth="0.3" strokeDasharray="2 3" />
                </motion.g>

                <defs>
                  <radialGradient id="neonGradient">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </radialGradient>
                </defs>
              </svg>

              {/* Pulsing overlay label */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-6 rounded bg-black/80 border border-brand-purple/20 px-2 py-0.5 text-[9px] text-white font-mono font-bold tracking-wider">
                devshop HQ
              </div>
            </div>

            <div className="text-[10px] text-gray-500 leading-normal border-t border-white/5 pt-3 flex items-center space-x-1 font-mono">
              <ShieldAlert className="h-3 w-3 text-brand-pink" />
              <span>SSH Tunnel Key available for verified vendors upon authorized contact.</span>
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}
