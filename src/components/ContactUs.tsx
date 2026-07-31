import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
  Leaf,
} from "lucide-react";

export default function ContactUs() {
  const [name, setName] = useState("Devon Carter");
  const [email, setEmail] = useState("devon.carter@devshop.io");
  const [subject, setSubject] = useState("Botanical Consultation Inquiry");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending inquiry to Aurex Production Lab
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setMessage("");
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
      {/* Header aligned to Ayurvedic wellness aesthetics */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-pink-400 font-mono text-xs uppercase tracking-widest">
          <Leaf className="h-4 w-4 text-pink-400" />
          <span>Aurex Botanical Sanctuary</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-white">
          Sanctuary Inquiries
        </h1>
        <p className="text-sm text-gray-300 max-w-xl font-sans leading-relaxed">
          Connect with our herbalists for custom organic skincare prescriptions,
          bulk botanical formulation requests, or ingredient sourcing inquiries.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Contact Form Left Column */}
        <div className="lg:col-span-7 rounded-3xl bg-rose-300/20 dark:bg-slate-900/60 border border-pink-500/20 p-6 relative overflow-hidden backdrop-blur-md shadow-xl">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs text-pink-400/90 font-mono">
                  YOUR FULL NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl bg-rose-300/20 dark:bg-slate-950/80 border border-pink-500/20 px-4 py-3 text-sm text-white focus:outline-none focus:pink-emerald-400 transition"
                  placeholder="e.g. Maya Lin"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-pink-400/90 font-mono">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl bg-rose-300/20 dark:bg-slate-950/80 border border-pink-500/20 px-4 py-3 text-sm text-white focus:outline-none focus:pink-emerald-400 transition"
                  placeholder="e.g. user@domain.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-pink-400/90 font-mono">
                CONSULTATION SUBJECT
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl bg-rose-300/20 dark:bg-slate-950/80 border border-pink-500/20 px-4 py-3 text-sm text-white focus:outline-none focus:pink-emerald-400 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-pink-400/90 font-mono">
                HERBAL & SKINCARE QUERY
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl bg-rose-300/20 dark:bg-slate-950/80 border border-pink-500/20 px-4 py-3 text-sm text-white focus:outline-none focus:pink-emerald-400 transition resize-none"
                placeholder="Describe your formulation or skin balance requirements..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-pink-800 py-4 font-semibold text-white shadow-lg shadow-pink-900/40 transition-all flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Transmit Inquiry</span>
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
                className="absolute inset-x-6 bottom-6 rounded-xl bg-emerald-950/90 border border-emerald-500/40 p-4 text-xs text-emerald-300 font-semibold text-center backdrop-blur-md"
              >
                Inquiry received successfully! Our master herbalist will review
                your formula within 24 hours.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info & Botanical Sanctuary Map Right Column */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          {/* Support Credentials cards */}
          <div className="rounded-2xl bg-rose-300/20 dark:bg-slate-900/40 border border-pink-500/10 p-5 space-y-4 font-sans backdrop-blur-sm">
            <h3 className="text-xs font-mono text-pink-400/80 uppercase tracking-widest">
              Sanctuary Coordinates
            </h3>

            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4.5 w-4.5 text-pink-400 shrink-0" />
                <span>
                  Aurex Herbal Lab, Kandy Botanical Corridor, Central Province,
                  LK
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4.5 w-4.5 text-pink-400 shrink-0" />
                <span className="font-mono text-xs">
                  sanctuary@aurex.production
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageSquare className="h-4.5 w-4.5 text-pink-300 shrink-0" />
                <span>Herbalist Hotline: +94 (81) 450-AUREX</span>
              </div>
            </div>
          </div>

          {/* Interactive botanical grid representation */}
          <div className="rounded-3xl bg-green-300/10 dark:bg-slate-950 border border-emerald-500/20 p-4 aspect-square max-w-[320px] mx-auto lg:max-w-none lg:w-full flex flex-col justify-between relative overflow-hidden group shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/30 to-transparent opacity-60 pointer-events-none" />

            <div className="flex justify-between items-center text-xs font-mono text-emerald-500/60">
              <span>LAT: 7.2906° N, LNG: 80.6337° E</span>
              <span className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-emerald-400 font-semibold">
                  LAB ACTIVE
                </span>
              </span>
            </div>

            {/* Simulated Botanical Garden Map / Leaf Grids */}
            <div className="flex-1 flex items-center justify-center py-4 relative">
              <svg
                className="w-full h-full max-h-[180px] text-emerald-950/80"
                viewBox="0 0 100 100"
                fill="none"
              >
                {/* Botanical orchard grids */}
                <line
                  x1="0"
                  y1="20"
                  x2="100"
                  y2="20"
                  stroke="currentColor"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                />
                <line
                  x1="0"
                  y1="50"
                  x2="100"
                  y2="50"
                  stroke="currentColor"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                />
                <line
                  x1="0"
                  y1="80"
                  x2="100"
                  y2="80"
                  stroke="currentColor"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                />

                <line
                  x1="20"
                  y1="0"
                  x2="20"
                  y2="100"
                  stroke="currentColor"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                />
                <line
                  x1="50"
                  y1="0"
                  x2="50"
                  y2="100"
                  stroke="currentColor"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                />
                <line
                  x1="80"
                  y1="0"
                  x2="80"
                  y2="100"
                  stroke="currentColor"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                />

                {/* Natural flow paths */}
                <path
                  d="M10 30 Q 50 60 90 20"
                  stroke="#065f46"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <path
                  d="M20 90 L 80 10"
                  stroke="#047857"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
                <path
                  d="M50 0 L 50 100"
                  stroke="#059669"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />

                {/* Central sanctuary marker */}
                <motion.g
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="4"
                    fill="url(#botanicalGradient)"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="10"
                    stroke="#10b981"
                    strokeWidth="0.5"
                    strokeDasharray="1 2"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="16"
                    stroke="#34d399"
                    strokeWidth="0.3"
                    strokeDasharray="2 3"
                  />
                </motion.g>

                <defs>
                  <radialGradient id="botanicalGradient">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#34d399" />
                  </radialGradient>
                </defs>
              </svg>

              {/* Pulsing overlay label */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-6 rounded bg-slate-950/90 border border-emerald-500/30 px-2 py-0.5 text-[9px] text-emerald-300 font-mono font-bold tracking-wider shadow-lg">
                aurex production lab
              </div>
            </div>

            <div className="text-[10px] text-gray-400 leading-normal border-t border-emerald-500/10 pt-3 flex items-center space-x-1 font-mono">
              <Sparkles className="h-3 w-3 text-emerald-400 shrink-0" />
              <span>
                Pure organic certification records accessible upon authorized
                request.
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
