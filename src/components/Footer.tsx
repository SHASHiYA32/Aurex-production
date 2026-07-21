import React from 'react';
import { motion } from 'motion/react';
import { ViewType } from '../app/types';
import { Blocks, Cpu, FolderGit2, Radio, Terminal } from 'lucide-react';

interface FooterProps {
  setView: (view: ViewType) => void;
}

export default function Footer({ setView }: FooterProps) {
  const links: { label: string; view: ViewType }[] = [
    { label: 'Shop Creators', view: 'landing' },
    { label: 'Latest Arrivals', view: 'products' },
    { label: 'Consignment Tracker', view: 'tracking' },
    { label: 'Sovereign Terminal', view: 'profile' },
    { label: 'Quantum Comms', view: 'contact' },
    { label: 'Creed & Origins', view: 'about' },
    { label: 'Logistics Rules', view: 'policies' }
  ];

  return (
    <footer className="mt-20 border-t border-white/5 bg-slate-950/90 text-gray-500 font-sans text-left">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 space-y-12">
        
        {/* Main Grid Content */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-12">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('landing')}>
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-brand-purple to-brand-cyan shadow">
                <Terminal className="h-4.5 w-4.5 text-white" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                dev<span className="bg-gradient-to-r from-brand-purple to-brand-cyan bg-clip-text text-transparent">shop</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
              Bespoke workspace creations and high-fidelity acoustics designed exclusively for the cognitive acceleration of developers and designers. Built on open standards, military-grade materials, and pristine physical ergonomics.
            </p>
          </div>

          {/* Useful Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono text-white font-semibold uppercase tracking-wider">Navigation Blueprint</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {links.map((lnk) => (
                <button
                  key={lnk.label}
                  onClick={() => setView(lnk.view)}
                  className="text-left text-gray-400 hover:text-brand-cyan transition duration-150"
                >
                  {lnk.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social and Tech Badges */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono text-white font-semibold uppercase tracking-wider">Sovereign Networks</h4>
            <div className="flex space-x-3">
              <motion.a
                whileHover={{ y: -2, color: '#ffffff' }}
                href="#"
                className="h-8 w-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition text-gray-400"
              >
                <FolderGit2 className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2, color: '#8b5cf6' }}
                href="#"
                className="h-8 w-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition text-gray-400"
              >
                <Blocks className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2, color: '#06b6d4' }}
                href="#"
                className="h-8 w-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition text-gray-400"
              >
                <Radio className="h-4 w-4" />
              </motion.a>
            </div>
            
            <div className="rounded-xl bg-white/5 border border-white/5 p-3 flex items-center space-x-2.5 text-[10px] text-gray-500 font-mono">
              <Cpu className="h-4 w-4 text-brand-purple" />
              <span>FIRMWARE UPDATE v2.14 LIVE</span>
            </div>
          </div>

        </div>

        {/* License & Trademark credits */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 devshop inc. Designed with precision. All blueprints, acoustic spectrum patents, and casing molds protected under sovereign creative licensing.</p>
          <div className="flex space-x-4 font-mono text-[10px]">
            <a href="#" className="hover:text-white transition">SECURITY POLICY</a>
            <a href="#" className="hover:text-white transition">LICENSE MATRIX</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
