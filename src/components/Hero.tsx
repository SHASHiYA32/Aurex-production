import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cpu, Layers, Sparkles, Flame } from 'lucide-react';
import { ViewType } from '../app/types';

interface HeroProps {
  setView: (view: ViewType) => void;
}

export default function Hero({ setView }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:py-24">
      {/* Background Mesh Gradients */}
      <div className="absolute top-10 left-1/4 -z-10 h-72 w-72 rounded-full bg-brand-purple/20 blur-[100px]" />
      <div className="absolute bottom-10 right-1/4 -z-10 h-80 w-80 rounded-full bg-brand-cyan/15 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-pink/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Tag Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 rounded-full bg-brand-purple/10 border border-brand-purple/20 px-3 py-1 text-xs font-semibold text-brand-purple"
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span className="font-mono tracking-wider uppercase text-[10px] sm:text-xs">The Ultimate Workspace Ascendancy</span>
            </motion.div>

            {/* Main Premium Typography Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white"
            >
              Precision tools for <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan bg-clip-text text-transparent">
                visionary developers
              </span>
            </motion.h1>

            {/* Description Subtext */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-xl text-base sm:text-lg text-gray-400 leading-relaxed font-sans"
            >
              Engineered beyond industry specs. Elevate your cognitive flow state with hand-curated mechanical keyboards, bespoke planar acoustics, and ambient sensory light columns.
            </motion.p>

            {/* Call To Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(139, 92, 246, 0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView('products')}
                className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-3.5 text-sm font-semibold text-white transition-all shadow-lg shadow-brand-purple/20"
              >
                <span>Explore Creations</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView('about')}
                className="flex items-center space-x-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 px-6 py-3.5 text-sm font-semibold text-gray-300 hover:text-white transition-all"
              >
                <span>Our Story</span>
              </motion.button>
            </motion.div>

            {/* Trust Stats / Features list */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-white/5"
            >
              <div>
                <span className="font-display text-2xl sm:text-3xl font-bold text-white block">42g</span>
                <span className="text-[11px] sm:text-xs text-gray-500 font-mono">LIGHTEST MOUSE</span>
              </div>
              <div>
                <span className="font-display text-2xl sm:text-3xl font-bold text-brand-purple block">99.4%</span>
                <span className="text-[11px] sm:text-xs text-gray-500 font-mono">POSITIVE RATING</span>
              </div>
              <div>
                <span className="font-display text-2xl sm:text-3xl font-bold text-brand-cyan block">3-Yr</span>
                <span className="text-[11px] sm:text-xs text-gray-500 font-mono">WARRANTY INCL.</span>
              </div>
            </motion.div>

          </div>

          {/* Premium Visual Composition Block */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex items-center justify-center">
            {/* Geometric Balance Wireframe Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-brand-purple/15 to-brand-cyan/15 blur-2xl rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] border border-white/5 rounded-full pointer-events-none hidden sm:block" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] border border-white/10 rounded-full pointer-events-none hidden sm:block" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] border border-white/15 rounded-full pointer-events-none hidden sm:block" />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative mx-auto max-w-[420px] lg:max-w-none"
            >
              {/* Glass Frame Container */}
              <div className="relative overflow-hidden rounded-3xl glass-panel p-3 sm:p-4 shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl bg-slate-950 aspect-[4/3] group">
                  <motion.img 
                    src="https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=1000&auto=format&fit=crop"
                    alt="AeroShift Pro Mechanical Keyboard"
                    className="h-full w-full object-cover object-center opacity-85 transition-transform duration-700 group-hover:scale-105"
                    animate={{
                      y: [0, -5, 0]
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Floating Micro Glass Pill */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 px-4 py-3">
                    <div className="text-left">
                      <span className="text-[10px] font-mono text-brand-purple uppercase tracking-wider font-semibold">Featured Masterpiece</span>
                      <h3 className="text-sm font-semibold text-white">AeroShift Pro v2</h3>
                    </div>
                    <span className="font-mono text-sm font-bold text-brand-cyan">$349</span>
                  </div>
                </div>
              </div>

              {/* Decorative floating badges */}
              <motion.div 
                className="absolute -top-6 -right-6 hidden sm:flex items-center space-x-2 rounded-2xl glass-panel border-white/20 p-3 shadow-xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="rounded-lg bg-orange-500/10 p-2 text-orange-400">
                  <Flame className="h-5 w-5 animate-pulse" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-mono text-gray-500">POPULARITY</div>
                  <div className="text-xs font-bold text-white">Selling Fast</div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -bottom-6 -left-6 hidden sm:flex items-center space-x-2 rounded-2xl glass-panel border-white/20 p-3 shadow-xl"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="rounded-lg bg-cyan-500/10 p-2 text-brand-cyan">
                  <Cpu className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-mono text-gray-500">FIRMWARE</div>
                  <div className="text-xs font-bold text-white">QMK / VIA Ready</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
