import React from 'react';
import { motion } from 'motion/react';
import { Box, Compass, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';

export default function AboutUs() {
  const principles = [
    {
      icon: Box,
      title: 'Acoustic Architecture',
      desc: 'We map, tune, and test frequency thocks. Gasket structures align mechanical impacts with comfortable tactile frequencies, protecting wrist joints.'
    },
    {
      icon: Compass,
      title: 'Ergonomic Trajectory',
      desc: 'Posture dictates endurance. From thoracic spinal backrests to carbon shell glide coefficients, we design products that prevent muscular fatigue.'
    },
    {
      icon: ShieldCheck,
      title: 'Military Material Integrity',
      desc: 'No flimsy synthetic covers. We source authentic CNC 6063 aerospace aluminum, sandblasted copper blocks, solid Walnut hardwood, and Cordura fibers.'
    },
    {
      icon: HeartHandshake,
      title: 'Open Source Community',
      desc: 'We support independent code environments. All controllers support custom HTTP APIs, open-source QMK/VIA key configurations, and smart IoT hooks.'
    }
  ];

  const founders = [
    {
      name: 'Kenji Nakamoto',
      role: 'Chief Acoustic Architect',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
      bio: 'Spent 15 years developing professional piano acoustics before turning his focus to the acoustic thock signatures of gasket mechanical boards.'
    },
    {
      name: 'Aris Thorne',
      role: 'Principal Industrial Designer',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop',
      bio: 'Pioneered custom carbon-fiber chassis moldings and posture grids for high-performance motorsport vehicles before joining devshop.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-6xl px-4 py-8 sm:px-8 space-y-16 text-left"
    >
      {/* Intro Header */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center space-x-2 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 px-3 py-1 text-xs font-semibold text-brand-cyan">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-mono tracking-wider uppercase text-[10px]">THE DEVSHOP CREED</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl">Origins of Flow State</h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
            Founded in late 2024 by a cohort of compiler engineers, aerospace designers, and audio keyboard enthusiasts, devshop arose from a singular, absolute dissatisfaction with generic office furniture and consumer-grade plastic accessories.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed font-sans">
            We believe that your physical typing workspace is the literal canvas of your mind. By refining materials, physical weights, structural gaskets, and asymmetric screen-angled illumination, we construct sensory environments that empower you to stay in deep cognitive focus longer.
          </p>
        </div>

        {/* Decorative Glass panel right side */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-3xl glass-panel p-6 border border-white/10 relative overflow-hidden aspect-[4/3] flex flex-col justify-between">
            <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-brand-cyan/10 blur-xl pointer-events-none" />
            <div className="font-mono text-[9px] text-gray-500">LEDGER BLUEPRINT // v0.24-RC1</div>
            
            <blockquote className="text-sm font-semibold italic text-white font-sans leading-relaxed pl-4 border-l-2 border-brand-purple">
              "We do not decorate workspaces. We engineer cognitive sanctuaries."
            </blockquote>
            
            <div className="text-right text-xs font-mono text-brand-cyan">
              - DEVSHOP CO-FOUNDERS
            </div>
          </div>
        </div>
      </div>

      {/* Core Design Principles */}
      <div className="space-y-8">
        <h2 className="font-display text-2xl font-bold text-white text-center sm:text-left">Engineering Doctrines</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((pr, i) => {
            const Icon = pr.icon;
            return (
              <div key={i} className="rounded-2xl bg-white/5 border border-white/5 p-5 space-y-3 hover:border-white/10 transition">
                <div className="h-10 w-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-brand-purple flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-white">{pr.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">{pr.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meet Founders Team */}
      <div className="space-y-8">
        <h2 className="font-display text-2xl font-bold text-white text-center sm:text-left">Architectural Guild</h2>
        <div className="grid gap-8 sm:grid-cols-2 max-w-4xl">
          {founders.map((fd, i) => (
            <div key={i} className="rounded-3xl glass-panel p-5 border border-white/10 flex flex-col sm:flex-row gap-5 items-center">
              <img src={fd.image} alt="" className="h-24 w-24 rounded-2xl object-cover border border-white/10 flex-shrink-0" />
              <div className="space-y-2 text-center sm:text-left">
                <div>
                  <h3 className="font-display text-base font-bold text-white">{fd.name}</h3>
                  <span className="font-mono text-xs text-brand-cyan">{fd.role}</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">{fd.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
