import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Lock, Mail, Eye, EyeOff, ArrowRight, FolderGit2, Code, KeyRound } from 'lucide-react';
import { ViewType } from '../app/types';

interface LoginProps {
  setView: (view: ViewType) => void;
  onLoginSuccess: (email: string, name: string) => void;
  key?: string;
}

export default function Login({ setView, onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!email.includes('@')) {
      setError('Please provide a valid quantum email address.');
      return;
    }
    if (password.length < 6) {
      setError('Sovereign credentials must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    // Simulate cryptographic authorization check
    setTimeout(() => {
      setIsLoading(false);
      // Retrieve name from email or default to 'Sovereign Developer'
      const nameFromEmail = email.split('@')[0];
      const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
      
      onLoginSuccess(email, formattedName);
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
      {/* Decorative Geometric Wireframe in Background */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden pointer-events-none">
        <div className="w-[300px] h-[300px] border border-brand-purple/10 rounded-full animate-pulse" />
        <div className="w-[200px] h-[200px] border border-brand-cyan/10 rounded-full" />
      </div>

      <div className="rounded-3xl glass-panel border border-white/10 p-8 space-y-8 relative overflow-hidden">
        {/* Subtle top indicator bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan" />

        {/* Header */}
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-purple to-brand-cyan shadow-lg shadow-brand-purple/20">
            <Terminal className="h-6 w-6 text-white" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white tracking-tight pt-2">
            Access Sovereign Node
          </h2>
          <p className="text-xs text-gray-400 font-mono">
            AUTHORIZATION PROTOCOL REQUIRED
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email input */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
              Node Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@devshop.io"
                required
                className="w-full glass-input rounded-xl py-3 pl-11 pr-4 text-sm font-sans focus:outline-none"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                Security Keyphrase
              </label>
              <button
                type="button"
                className="text-[10px] font-mono text-brand-purple hover:text-brand-cyan transition"
                onClick={() => setView('policies')}
              >
                FORGOT KEY?
              </button>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full glass-input rounded-xl py-3 pl-11 pr-11 text-sm font-sans focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-500 hover:text-white transition"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Validation Error feedback */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-mono text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3"
            >
              ⚠️ {error}
            </motion.div>
          )}

          {/* Action Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full py-3.5 bg-gradient-to-r from-brand-purple to-brand-cyan rounded-xl font-bold text-xs text-white shadow-lg shadow-brand-purple/20 flex items-center justify-center space-x-2 cursor-pointer mt-6"
          >
            {isLoading ? (
              <div className="h-4.5 w-4.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                <span>VALIDATE PROTOCOL</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </motion.button>

        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5" />
          </div>
          <span className="relative px-3 bg-slate-950 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            or quick pass
          </span>
        </div>

        {/* Social Credential Logins */}
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => {
              setEmail('git.dev@github.com');
              setPassword('securepassword123');
            }}
            className="flex flex-col items-center justify-center rounded-xl border border-white/5 bg-white/5 py-2.5 hover:bg-white/10 hover:border-white/10 transition group"
            title="Pre-fill GitHub testing account"
          >
            <FolderGit2 className="h-4.5 w-4.5 text-gray-400 group-hover:text-white transition" />
            <span className="text-[9px] font-mono text-gray-500 mt-1 uppercase group-hover:text-gray-300">GitHub</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail('lab.architect@gitlab.com');
              setPassword('securepassword123');
            }}
            className="flex flex-col items-center justify-center rounded-xl border border-white/5 bg-white/5 py-2.5 hover:bg-white/10 hover:border-white/10 transition group"
            title="Pre-fill GitLab testing account"
          >
            <Code className="h-4.5 w-4.5 text-gray-400 group-hover:text-white transition" />
            <span className="text-[9px] font-mono text-gray-500 mt-1 uppercase group-hover:text-gray-300">GitLab</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail('quantum.crypt@matrix.org');
              setPassword('securepassword123');
            }}
            className="flex flex-col items-center justify-center rounded-xl border border-white/5 bg-white/5 py-2.5 hover:bg-white/10 hover:border-white/10 transition group"
            title="Pre-fill Matrix testing account"
          >
            <KeyRound className="h-4.5 w-4.5 text-gray-400 group-hover:text-white transition" />
            <span className="text-[9px] font-mono text-gray-500 mt-1 uppercase group-hover:text-gray-300">SSH/Key</span>
          </button>
        </div>

        {/* Route to register */}
        <p className="text-xs text-gray-400 text-center font-sans">
          No authorized node identity?{' '}
          <button
            onClick={() => setView('register')}
            className="font-semibold text-brand-cyan hover:underline transition"
          >
            Request registration
          </button>
        </p>
      </div>
    </motion.div>
  );
}
