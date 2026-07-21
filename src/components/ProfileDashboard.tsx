import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Mail, Phone, MapPin, Award, History, Sparkles, Cpu, Check, Edit2 } from 'lucide-react';
import { UserProfile, Order } from '../app/types';

interface ProfileDashboardProps {
  profile: UserProfile;
  orders: Order[];
  onUpdateProfile: (updated: UserProfile) => void;
  onLogout?: () => void;
  key?: string;
}

export default function ProfileDashboard({ profile, orders, onUpdateProfile, onLogout }: ProfileDashboardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Accordion state for past order summaries
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name,
      email,
      phone,
      address
    });
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const toggleOrderAccordion = (id: string) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  const tierNextMilestone = 15000;
  const progressPercent = (profile.points / tierNextMilestone) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-6xl px-4 py-8 sm:px-8 space-y-8 text-left"
    >
      {/* Intro Greetings card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-extrabold text-white">Sovereign Terminal</h1>
          <p className="text-sm text-gray-400 font-sans">
            Oversee order histories, loyalty reward metrics, and custom delivery settings.
          </p>
        </div>
        
        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 text-xs text-emerald-400 font-medium flex items-center space-x-1.5"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Profile record synchronized.</span>
          </motion.div>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Left Hand: Profile & Loyalty Card */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Main User Card */}
          <div className="rounded-3xl glass-panel p-6 border border-white/10 text-center relative overflow-hidden group">
            
            {/* Background mesh glow */}
            <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-brand-purple/10 blur-2xl -z-10 group-hover:bg-brand-purple/20 transition-colors" />

            <div className="space-y-4 relative">
              
              {/* Avatar circle */}
              <div className="relative mx-auto h-20 w-20 rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shadow-md">
                <img src={profile.avatar} alt="" className="h-full w-full object-cover" />
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-white">{profile.name}</h2>
                <span className="font-mono text-xs text-gray-500">{profile.email}</span>
              </div>

              {/* Membership badge */}
              <div className="inline-flex items-center space-x-1.5 rounded-full bg-gradient-to-r from-brand-purple/10 to-brand-cyan/10 border border-brand-purple/20 px-3.5 py-1 text-xs font-semibold text-brand-purple">
                <Award className="h-3.5 w-3.5 text-brand-cyan" />
                <span className="font-mono uppercase tracking-wider text-[10px]">{profile.tier} Sovereign</span>
              </div>

              {onLogout && (
                <div className="pt-2">
                  <button
                    onClick={onLogout}
                    className="inline-flex items-center space-x-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 px-3.5 py-1.5 text-[10px] font-mono text-rose-400 hover:bg-rose-500/20 transition cursor-pointer uppercase tracking-widest"
                  >
                    <span>De-authorize Node</span>
                  </button>
                </div>
              )}

            </div>
          </div>

          {/* Loyalty Rewards Card */}
          <div className="rounded-3xl glass-panel p-6 border border-white/10 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">LOYALTY REWARDS LEDGER</span>
              <span className="text-brand-purple font-bold">{profile.points} pts</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-white font-semibold">Active Tier: {profile.tier}</span>
                <span className="text-[10px] font-mono text-gray-500">Goal: Elite Black (15k pts)</span>
              </div>
              
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  className="h-full bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan"
                />
              </div>
            </div>

            <p className="text-[11px] text-gray-500 leading-normal">
              Earn 10 rewards points for every dollar authorized. Points qualify you for complimentary bespoke desk accessories, hand-lubed switch kits, and express priority carrier upgrades.
            </p>
          </div>

          {/* Custom Dev Stats (Theme appropriate details) */}
          <div className="rounded-3xl bg-white/5 border border-white/5 p-6 space-y-4">
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Dev Metrics Powered</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-2xl bg-black/40 border border-white/5">
                <span className="text-lg font-mono font-bold text-white block">2.4k+</span>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-mono">CODE COMPILES</span>
              </div>
              <div className="p-3 rounded-2xl bg-black/40 border border-white/5">
                <span className="text-lg font-mono font-bold text-brand-purple block">4.8M</span>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-mono">KEYSTROKES</span>
              </div>
              <div className="p-3 rounded-2xl bg-black/40 border border-white/5 col-span-2">
                <span className="text-sm font-semibold text-brand-cyan block">AeroShift Linear Slate</span>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-mono">ACTIVE KEYSWITCH ACOUSTIC</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Hand: Editable Profile details + Order History Accordions */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Settings Section (Interactive inputs) */}
          <div className="rounded-3xl glass-panel p-6 border border-white/10 space-y-5">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center space-x-2">
                <Cpu className="h-5 w-5 text-brand-cyan" />
                <h3 className="font-display text-base font-bold text-white">Sovereign Profile Credentials</h3>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-xs font-mono font-semibold text-brand-purple hover:text-brand-cyan transition flex items-center space-x-1"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>{isEditing ? 'Cancel Edit' : 'Edit Credentials'}</span>
              </button>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400 font-mono">RECIPIENT NAME</label>
                  <input
                    type="text"
                    required
                    disabled={!isEditing}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl glass-input px-4 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400 font-mono">SOVEREIGN EMAIL</label>
                  <input
                    type="email"
                    required
                    disabled={!isEditing}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl glass-input px-4 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400 font-mono">COMMUNICATION DIRECTPHONE</label>
                  <input
                    type="text"
                    required
                    disabled={!isEditing}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl glass-input px-4 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400 font-mono">LEDGER SHIPPING RESIDENCE</label>
                  <input
                    type="text"
                    required
                    disabled={!isEditing}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl glass-input px-4 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {isEditing && (
                <motion.button
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  type="submit"
                  className="w-full rounded-xl bg-brand-purple py-3 text-sm font-semibold text-white shadow-lg shadow-brand-purple/10 hover:bg-brand-purple/90 transition-all text-center"
                >
                  Synchronize Profile ledgers
                </motion.button>
              )}
            </form>
          </div>

          {/* Collapsible Order History Accordion */}
          <div className="rounded-3xl glass-panel p-6 border border-white/10 space-y-4">
            <div className="flex items-center space-x-2 mb-2">
              <History className="h-5 w-5 text-brand-purple" />
              <h3 className="font-display text-base font-bold text-white">Purchase Escrow Registries</h3>
            </div>

            {orders.length === 0 ? (
              <div className="py-8 text-center text-gray-500 text-sm">
                No purchases registered. Enter checkout to record an active escrow ledger.
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => {
                  const isExpanded = expandedOrder === order.id;
                  return (
                    <div 
                      key={order.id} 
                      className="rounded-2xl border border-white/5 bg-slate-900/60 overflow-hidden"
                    >
                      {/* Accordion Trigger header */}
                      <div 
                        onClick={() => toggleOrderAccordion(order.id)}
                        className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-left">
                          <span className="font-mono text-sm font-bold text-white">{order.id}</span>
                          <span className="text-xs text-gray-500 font-mono">{order.date}</span>
                          <span className={`text-[10px] uppercase font-bold font-mono tracking-wider px-2 py-0.5 rounded-md ${
                            order.status === 'Delivered' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                              : 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <span className="font-mono text-sm font-bold text-white">${order.totalAmount}</span>
                          <span className="text-xs text-gray-500">{isExpanded ? 'Collapse' : 'Details'}</span>
                        </div>
                      </div>

                      {/* Expanding Accordion Body */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="border-t border-white/5 bg-slate-950/40"
                          >
                            <div className="p-4 space-y-4 text-left">
                              
                              {/* Order Items */}
                              <div className="space-y-3">
                                {order.items.map((it, i) => (
                                  <div key={i} className="flex justify-between items-center text-xs">
                                    <div className="flex items-center space-x-2">
                                      <img src={it.image} alt="" className="h-8 w-8 rounded bg-slate-900 object-cover" />
                                      <span className="text-white font-medium">{it.productName}</span>
                                    </div>
                                    <span className="font-mono text-gray-400">${it.price} x {it.quantity}</span>
                                  </div>
                                ))}
                              </div>

                              {/* Details Summary Grid */}
                              <div className="grid gap-4 grid-cols-2 pt-3 border-t border-white/5 text-xs">
                                <div className="space-y-1">
                                  <span className="text-gray-500 font-mono block">WAYBILL NUM</span>
                                  <span className="font-mono text-white select-all block truncate max-w-[200px]">{order.trackingNumber}</span>
                                </div>
                                <div className="space-y-1">
                                  <span className="text-gray-500 font-mono block">CARRIER HANDOVER ADDRESS</span>
                                  <span className="text-gray-300 block truncate max-w-[200px]">{order.shippingAddress}</span>
                                </div>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </motion.div>
  );
}
