import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  User,
  ShieldCheck,
  Menu,
  X,
  Terminal,
  Radio,
  Sun,
  Moon,
  Laptop,
  LogOut,
} from "lucide-react";
import { ViewType } from "../app/types";

interface NavbarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  cartCount: number;
  openCart: () => void;
  userPoints: number;
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
  isAuthenticated: boolean;
  onLogout: () => void;
}

export default function Navbar({
  currentView,
  setView,
  cartCount,
  openCart,
  userPoints,
  theme,
  setTheme,
  isAuthenticated,
  onLogout,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Prevent server/client icon mismatch during hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems: { label: string; view: ViewType }[] = [
    { label: "Shop", view: "landing" },
    { label: "Arrivals", view: "products" },
    { label: "Tracking", view: "tracking" },
    { label: "About", view: "about" },
    { label: "Policies", view: "policies" },
    { label: "Support", view: "contact" },
  ];

  const themeOptions = [
    { id: "light", label: "Light Mode", icon: Sun },
    { id: "dark", label: "Dark Mode", icon: Moon },
    { id: "system", label: "System Theme", icon: Laptop },
  ] as const;

  const ActiveThemeIcon =
    theme === "light" ? Sun : theme === "dark" ? Moon : Laptop;

  const handleNavClick = (view: ViewType) => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <motion.div
            onClick={() => setView("landing")}
            className="flex cursor-pointer items-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-purple to-brand-cyan shadow-lg shadow-brand-purple/20">
              <Terminal className="h-5 w-5 text-white" />
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-cyan opacity-40 blur-sm" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              dev
              <span className="bg-gradient-to-r from-brand-purple to-brand-cyan bg-clip-text text-transparent">
                shop
              </span>
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive =
                currentView === item.view ||
                (item.view === "landing" && currentView === "product-detail");
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`relative px-4 py-2 font-display text-sm font-medium transition-colors duration-200 hover:text-white ${
                    isActive ? "text-white font-semibold" : "text-gray-400"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-brand-purple to-brand-cyan"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right-Side Operations */}
          {/* Right-Side Operations */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Theme Selector Dropdown */}
            <div className="relative z-55">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition cursor-pointer"
                title="Select interface theme"
              >
                {mounted ? (
                  <ActiveThemeIcon className="h-4.5 w-4.5" />
                ) : (
                  <div className="h-4.5 w-4.5" />
                )}
              </motion.button>

              <AnimatePresence>
                {themeDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40 cursor-default"
                      onClick={() => setThemeDropdownOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute right-0 mt-2 z-50 w-44 rounded-2xl border border-white/10 bg-slate-950/95 p-1.5 shadow-2xl backdrop-blur-md"
                    >
                      <div className="px-2.5 py-1.5 text-[9px] font-mono text-gray-500 uppercase tracking-wider border-b border-white/5 mb-1 text-left">
                        AESTHETIC MATRIX
                      </div>
                      {themeOptions.map((opt) => {
                        const Icon = opt.icon;
                        const isSelected = theme === opt.id;
                        return (
                          <button
                            key={opt.id}
                            onClick={() => {
                              setTheme(opt.id);
                              setThemeDropdownOpen(false);
                            }}
                            className={`flex w-full items-center space-x-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                              isSelected
                                ? "bg-gradient-to-r from-brand-purple/20 to-brand-cyan/20 border border-white/10 text-white"
                                : "text-gray-400 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 ${isSelected ? "text-brand-purple animate-pulse" : "text-gray-400"}`}
                            />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Render Auth-dependent items only after mount to prevent hydration mismatch */}
            {mounted && (
              <>
                {/* Loyalty Tier Indicator */}
                {isAuthenticated && (
                  <motion.div
                    onClick={() => handleNavClick("profile")}
                    className="hidden lg:flex cursor-pointer items-center space-x-2 rounded-full bg-white/5 border border-white/10 px-3 py-1.5 hover:bg-white/10 hover:border-white/20 transition"
                    whileHover={{ scale: 1.03 }}
                  >
                    <Radio className="h-3.5 w-3.5 text-brand-purple animate-pulse" />
                    <span className="font-mono text-xs text-brand-purple font-semibold">
                      {userPoints} pts
                    </span>
                  </motion.div>
                )}

                {/* Profile / Auth Button */}
                {isAuthenticated ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNavClick("profile")}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                      currentView === "profile"
                        ? "bg-brand-purple/20 border border-brand-purple/40 text-brand-purple"
                        : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                    title="Sovereign Profile Dashboard"
                  >
                    <User className="h-5 w-5" />
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleNavClick("login")}
                    className="rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-purple/10"
                  >
                    Sign In
                  </motion.button>
                )}
              </>
            )}

            {/* Cart Button with micro-animation */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white transition"
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-brand-purple to-brand-pink text-[10px] font-bold text-white shadow-lg shadow-brand-purple/40"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white md:hidden transition"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-[61px] left-0 right-0 z-30 w-full glass-panel border-b border-white/10 p-4 md:hidden"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const isActive = currentView === item.view;
                return (
                  <button
                    key={item.view}
                    onClick={() => handleNavClick(item.view)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left font-display text-base font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-brand-purple/20 to-brand-cyan/20 border border-white/10 text-white"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <div className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                    )}
                  </button>
                );
              })}

              {/* Mobile Points indicator */}
              <div
                onClick={() => handleNavClick("profile")}
                className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5 text-brand-purple" />
                  <span className="text-sm font-medium text-gray-300">
                    Loyalty Points
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-brand-purple">
                  {userPoints} pts
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
