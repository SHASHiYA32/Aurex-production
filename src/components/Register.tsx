import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Lock, Mail, User, Eye, EyeOff, ArrowRight, ShieldAlert } from 'lucide-react';
import { ViewType } from '../app/types';

interface RegisterProps {
  setView: (view: ViewType) => void;
  onRegisterSuccess: (name: string, email: string) => void;
  key?: string;
}

export default function Register({ setView, onRegisterSuccess }: RegisterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Field Validations
    if (name.trim().length < 2) {
      setError('Please provide your actual name or handle.');
      return;
    }
    if (!email.includes('@')) {
      setError('A valid node email coordinate is required.');
      return;
    }
    if (password.length < 6) {
      setError('Security keyphrase must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Your security keyphrase confirmations do not match.');
      return;
    }
    if (!agree) {
      setError('You must accept the Logistical Shipping & Return Framework.');
      return;
    }

    setIsLoading(true);

    // Simulate key generation and profile entry
    setTimeout(() => {
      setIsLoading(false);
      onRegisterSuccess(name, email);
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-md px-4 py-12 text-left"
    >
      {/* Decorative Geometric Wireframe */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden pointer-events-none">
        <div className="w-[340px] h-[340px] border border-brand-purple/5 rounded-full" />
        <div className="w-[240px] h-[240px] border border-brand-cyan/10 rounded-full" />
      </div>

      <div className="rounded-3xl glass-panel border border-white/10 p-8 space-y-6 relative overflow-hidden">
        {/* Top glow strip */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-cyan via-brand-pink to-brand-purple" />

        {/* Header */}
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-cyan to-brand-purple shadow-lg shadow-brand-cyan/20">
            <Terminal className="h-6 w-6 text-white" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white tracking-tight pt-2">
            Register Workspace Node
          </h2>
          <p className="text-xs text-gray-400 font-mono">
            ESTABLISH OFF-CHAIN IDENTITY
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name input */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
              Operator Handle / Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ada Lovelace"
                required
                className="w-full glass-input rounded-xl py-3 pl-11 pr-4 text-sm font-sans focus:outline-none"
              />
            </div>
          </div>

          {/* Email input */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
              Node Email Coordinate
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ada@devshop.io"
                required
                className="w-full glass-input rounded-xl py-3 pl-11 pr-4 text-sm font-sans focus:outline-none"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                Keyphrase
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  required
                  className="w-full glass-input rounded-xl py-3 pl-10 pr-3 text-sm font-sans focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                Confirm
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••"
                  required
                  className="w-full glass-input rounded-xl py-3 pl-10 pr-3 text-sm font-sans focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Password reveal control */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-[10px] font-mono text-gray-400 hover:text-white flex items-center space-x-1"
            >
              {showPassword ? (
                <>
                  <EyeOff className="h-3 w-3" />
                  <span>Hide security keyphrases</span>
                </>
              ) : (
                <>
                  <Eye className="h-3 w-3" />
                  <span>Show security keyphrases</span>
                </>
              )}
            </button>
          </div>

          {/* Agreement Checkbox */}
          <div className="flex items-start space-x-2.5 pt-2">
            <input
              type="checkbox"
              id="agree-checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-white/10 bg-white/5 text-brand-purple focus:ring-brand-purple cursor-pointer"
            />
            <label htmlFor="agree-checkbox" className="text-xs text-gray-400 cursor-pointer select-none leading-normal">
              I authorize storage of physical delivery attributes and agree to the{' '}
              <button
                type="button"
                onClick={() => setView('policies')}
                className="text-brand-cyan hover:underline"
              >
                Logistical & Return Framework
              </button>
              .
            </label>
          </div>

          {/* Validation Feedback */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-mono text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 flex items-start space-x-1.5"
            >
              <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Action Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full py-3.5 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-xl font-bold text-xs text-white shadow-lg shadow-brand-cyan/20 flex items-center justify-center space-x-2 cursor-pointer mt-4"
          >
            {isLoading ? (
              <div className="h-4.5 w-4.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                <span>ESTABLISH IDENTITY</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </motion.button>

        </form>

        {/* Route to login */}
        <p className="text-xs text-gray-400 text-center font-sans pt-4 border-t border-white/5">
          Already established coordinate?{' '}
          <button
            onClick={() => setView('login')}
            className="font-semibold text-brand-purple hover:underline transition"
          >
            Sign in here
          </button>
        </p>
      </div>
    </motion.div>
  );
}
