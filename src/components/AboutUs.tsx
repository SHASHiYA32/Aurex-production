import React from "react";
import { motion } from "motion/react";
import {
  Box,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function AboutUs() {
  const principles = [
    {
      icon: Box,
      title: "Botanical Architecture",
      desc: "We map, extract, and test natural synergies. Cold-pressed structures align pure herb impacts with skin nourishment, protecting cellular health.",
    },
    {
      icon: Compass,
      title: "Holistic Trajectory",
      desc: "Wellness dictates balance. From ancient Ayurvedic texts to modern dermatological standards, we design formulations that prevent chemical fatigue.",
    },
    {
      icon: ShieldCheck,
      title: "Pure Material Integrity",
      desc: "No harmful synthetic fillers. We source authentic wildcrafted herbs, cold-pressed oils, organic floral waters, and therapeutic-grade essential extracts.",
    },
    {
      icon: HeartHandshake,
      title: "Sovereign Community",
      desc: "We support sustainable farming. All ingredient sourcing aligns with ethical trade, eco-friendly cruelty-free practices, and transparent green standards.",
    },
  ];

  const founders = [
    {
      name: "Dr. Aarav Sharma",
      role: "Chief Ayurvedic Practitioner",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
      bio: "Spent 15 years studying traditional royal botanical pharmacopeia before turning his focus to modern clean skincare and herbal infusions.",
    },
    {
      name: "Ananya Varma",
      role: "Principal Formulations Expert",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop",
      bio: "Pioneered organic extraction methods and purity standards for high-end natural wellness collections before co-founding aurex.",
    },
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
            <span className="font-mono tracking-wider uppercase text-[10px]">
              THE AUREX CREED
            </span>
          </div>
          <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
            Origins of Natural Radiance
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
            Founded in late 2024 by a cohort of Ayurvedic practitioners, organic
            chemists, and herbal enthusiasts, aurex arose from a singular,
            absolute dissatisfaction with chemical-laden cosmetics and synthetic
            skincare.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed font-sans">
            We believe that your daily skincare ritual is a sacred connection to
            nature. By refining botanical extracts, cold-pressed oils, active
            herbal formulas, and pure aromatic waters, we construct sensory
            wellness environments that empower your skin to thrive naturally.
          </p>
        </div>

        {/* Decorative Glass panel right side */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-3xl glass-panel p-6 border border-white/10 relative overflow-hidden aspect-[4/3] flex flex-col justify-between">
            <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-brand-cyan/10 blur-xl pointer-events-none" />
            <div className="font-mono text-[9px] text-gray-500">
              LEDGER BLUEPRINT // v0.24-RC1
            </div>

            <blockquote className="text-sm font-semibold italic text-white font-sans leading-relaxed pl-4 border-l-2 border-brand-purple">
              "We do not mask skin conditions. We engineer natural purity."
            </blockquote>

            <div className="text-right text-xs font-mono text-brand-cyan">
              - AUREX CO-FOUNDERS
            </div>
          </div>
        </div>
      </div>

      {/* Core Design Principles */}
      <div className="space-y-8">
        <h2 className="font-display text-2xl font-bold text-white text-center sm:text-left">
          Engineering Doctrines
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((pr, i) => {
            const Icon = pr.icon;
            return (
              <div
                key={i}
                className="rounded-2xl bg-white/5 border border-white/5 p-5 space-y-3 hover:border-white/10 transition"
              >
                <div className="h-10 w-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-brand-purple flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-white">
                  {pr.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  {pr.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meet Founders Team */}
      <div className="space-y-8">
        <h2 className="font-display text-2xl font-bold text-white text-center sm:text-left">
          Architectural Guild
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 max-w-4xl">
          {founders.map((fd, i) => (
            <div
              key={i}
              className="rounded-3xl glass-panel p-5 border border-white/10 flex flex-col sm:flex-row gap-5 items-center"
            >
              <img
                src={fd.image}
                alt=""
                className="h-24 w-24 rounded-2xl object-cover border border-white/10 flex-shrink-0"
              />
              <div className="space-y-2 text-center sm:text-left">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {fd.name}
                  </h3>
                  <span className="font-mono text-xs text-brand-cyan">
                    {fd.role}
                  </span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  {fd.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
