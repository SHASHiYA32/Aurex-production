"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, Order, Product, UserProfile, ViewType } from "./types";
import { INITIAL_ORDERS, INITIAL_PROFILE, PRODUCTS } from "@/data/products";
import Navbar from "@/components/Navbar";
import CartSidebar from "@/components/CartSidebar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import LatestArrivals from "@/components/LatestArrivals";
import ProductDetails from "@/components/ProductDetails";
import OrderTracking from "@/components/OrderTracking";
import ProfileDashboard from "@/components/ProfileDashboard";
import Login from "@/components/Login";
import Register from "@/components/Register";
import ContactUs from "@/components/ContactUs";
import AboutUs from "@/components/AboutUs";
import Policies from "@/components/Policies";
import Footer from "@/components/Footer";
import { ArrowRight, ShoppingBag } from "lucide-react";

export default function App() {
  const [view, setView] = useState<ViewType>("landing");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ordersList, setOrdersList] = useState<Order[]>(INITIAL_ORDERS);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [cartOpen, setCartOpen] = useState(false);

  // Theme configuration
  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    if (typeof window === "undefined") return "system";
    const cached = localStorage.getItem("devshop_theme") as
      | "light"
      | "dark"
      | "system";
    return cached || "system";
  });

  // Auth configuration (Defaulting to authenticated with INITIAL_PROFILE data for continuous high-fidelity display)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window === "undefined") return false; // Or true, depending on your default SSR state
    const cached = localStorage.getItem("devshop_auth");
    return cached !== "false";
  });

  // Theme application and observer synchronization
  useEffect(() => {
    const applyTheme = () => {
      const root = document.documentElement;
      let actualTheme = theme;
      if (theme === "system") {
        const isDark = window.matchMedia(
          "(prefers-color-scheme: dark)",
        ).matches;
        actualTheme = isDark ? "dark" : "light";
      }

      if (actualTheme === "dark") {
        root.classList.remove("light");
        root.classList.add("dark");
        root.style.colorScheme = "dark";
      } else {
        root.classList.remove("dark");
        root.classList.add("light");
        root.style.colorScheme = "light";
      }
    };

    applyTheme();
    localStorage.setItem("devshop_theme", theme);

    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const listener = () => applyTheme();
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, [theme]);

  // Auth local storage synchronization
  useEffect(() => {
    localStorage.setItem("devshop_auth", String(isAuthenticated));
  }, [isAuthenticated]);

  // Micro-interaction alert for adding item to cart
  const [cartAlert, setCartAlert] = useState<{ show: boolean; text: string }>({
    show: false,
    text: "",
  });

  // Load cart from local storage on mount (optional robust local persistence)
  useEffect(() => {
    const cached = localStorage.getItem("devshop_cart");
    if (cached) {
      try {
        setCart(JSON.parse(cached));
      } catch (e) {
        console.error("Cart cache decoding exception", e);
      }
    }
  }, []);

  // Sync cart to local storage when changed
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("devshop_cart", JSON.stringify(newCart));
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setView("product-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (
    product: Product,
    selectedOptions: { [key: string]: string },
  ) => {
    const existingIndex = cart.findIndex((item) => {
      const isSameProduct = item.product.id === product.id;
      const isSameOptions = Object.entries(selectedOptions).every(
        ([k, v]) => item.selectedOptions[k] === v,
      );
      return isSameProduct && isSameOptions;
    });

    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = [...cart];
      updated[existingIndex].quantity += 1;
    } else {
      updated = [...cart, { product, quantity: 1, selectedOptions }];
    }

    saveCart(updated);

    // Trigger animated micro notification
    setCartAlert({
      show: true,
      text: `Added "${product.name}" to your beauty care cart.`,
    });

    // Auto-open sliding cart drawer for premium responsive feedback loop!
    setTimeout(() => {
      setCartOpen(true);
    }, 450);

    // Fade out alert after 3 seconds
    setTimeout(() => {
      setCartAlert((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    const updated = [...cart];
    updated[index].quantity = quantity;
    saveCart(updated);
  };

  const handleRemoveItem = (index: number) => {
    const updated = cart.filter((_, i) => i !== index);
    saveCart(updated);
  };

  const handleCheckoutComplete = (newOrder: Order) => {
    // Append to active simulated orders
    setOrdersList([newOrder, ...ordersList]);

    // Wipe cart
    saveCart([]);

    // Increment user points based on order total (10 pts per dollar)
    const pointsAwarded = Math.round(newOrder.totalAmount * 10);
    setUserProfile((prev) => ({
      ...prev,
      points: prev.points + pointsAwarded,
      tier: (prev.points + pointsAwarded > 15000
        ? "Gold Lotus"
        : prev.tier) as UserProfile["tier"],
    }));

    // Auto-route to tracking page to instantly check status
    setTimeout(() => {
      setView("tracking");
      setCartOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 2500);
  };

  const handleUpdateProfile = (updated: UserProfile) => {
    setUserProfile(updated);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView("login");
    setCartAlert({
      show: true,
      text: "You have been logged out successfully.",
    });
    setTimeout(() => {
      setCartAlert({ show: false, text: "" });
    }, 3500);
  };

  const handleLoginSuccess = (email: string, name: string) => {
    setIsAuthenticated(true);
    setUserProfile((prev) => ({
      ...prev,
      email,
      name,
      avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(name)}`,
    }));
    setView("profile");
    setCartAlert({
      show: true,
      text: `Welcome back, ${name}. Your herbal beauty journey continues.`,
    });
    setTimeout(() => {
      setCartAlert({ show: false, text: "" });
    }, 4500);
  };

  const handleRegisterSuccess = (name: string, email: string) => {
    setIsAuthenticated(true);
    setUserProfile({
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(name)}`,
      tier: "Silver",
      points: 500,
      joinedDate: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      phone: "+1 (555) 012-3456",
      address: "123 Herbal Lane, Wellness Grove, CA",
    });
    setView("profile");
    setCartAlert({
      show: true,
      text: `Welcome to Aurex! +500 reward points credited!`,
    });
    setTimeout(() => {
      setCartAlert({ show: false, text: "" });
    }, 4500);
  };

  // Quick calculate count
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter out featured products for landing layout
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);

  return (
    <div className="relative min-h-screen bg-[#020617] text-gray-100 flex flex-col justify-between selection:bg-brand-purple/30 selection:text-white">
      {/* Background neon visual noise */}
      <div className="pointer-events-none absolute inset-0 -z-50 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-brand-purple/15 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[-10%] h-[700px] w-[700px] rounded-full bg-brand-pink/15 blur-[150px]" />
      </div>

      {/* Glass Sticky Navigation Header */}
      <Navbar
        currentView={view}
        setView={setView}
        cartCount={cartItemsCount}
        openCart={() => setCartOpen(true)}
        userPoints={userProfile.points}
        theme={theme}
        setTheme={setTheme}
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      />

      {/* Floating Micro-Notification Alert */}
      <AnimatePresence>
        {cartAlert.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-50 rounded-2xl glass-panel border border-brand-cyan/30 bg-slate-950/90 p-4 shadow-xl max-w-sm flex items-center space-x-3.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
              <ShoppingBag className="h-5 w-5 animate-bounce" />
            </div>
            <div className="text-left font-sans text-xs">
              <span className="font-bold text-white block">Cart Updated</span>
              <span className="text-gray-400">{cartAlert.text}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sliding Glass Drawer Shopping Cart */}
      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckoutComplete={handleCheckoutComplete}
        userAddress={userProfile.address}
      />

      {/* Dynamic View Switcher with animations */}
      <main className="flex-1 pb-16">
        <AnimatePresence mode="wait">
          {view === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-16"
            >
              {/* Premium Hero section */}
              <Hero setView={setView} />

              {/* Curated Featured bento grid */}
              <section className="mx-auto max-w-7xl px-4 sm:px-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-left">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-brand-purple font-semibold uppercase tracking-wider">
                      HERBAL CARE
                    </span>
                    <h2 className="font-display text-3xl font-extrabold text-white">
                      Handcrafted Essentials
                    </h2>
                    <p className="text-sm text-gray-400">
                      Our signature organic formulations, herbal oils, and
                      rejuvenating skin remedies.
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ x: 4 }}
                    onClick={() => setView("products")}
                    className="flex items-center space-x-1 text-sm font-semibold text-brand-purple hover:text-brand-cyan transition duration-150 self-start sm:self-auto"
                  >
                    <span>View All Products</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {featuredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onSelect={handleSelectProduct}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </section>

              {/* Informative highlight banner */}
              <section className="mx-auto max-w-7xl px-4 sm:px-8">
                <div className="relative overflow-hidden rounded-3xl glass-panel p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
                  <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-brand-cyan/5 blur-3xl pointer-events-none" />
                  <div className="space-y-3 relative">
                    <span className="font-mono text-xs text-brand-cyan font-bold uppercase tracking-wider">
                      AYURVEDIC CONSULTATION
                    </span>
                    <h3 className="font-display text-2xl font-extrabold text-white">
                      Need a custom skincare routine?
                    </h3>
                    <p className="text-sm text-gray-400 max-w-xl font-sans">
                      Our Ayurvedic specialists craft custom organic
                      formulations tailored to your unique skin type and natural
                      wellness goals. Reach out to our experts.
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setView("contact")}
                    className="rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-3.5 text-sm font-semibold text-white shadow shadow-brand-purple/20 relative"
                  >
                    Request Herbal Consultation
                  </motion.button>
                </div>
              </section>
            </motion.div>
          )}

          {view === "products" && (
            <LatestArrivals
              key="products"
              onSelectProduct={handleSelectProduct}
              onAddToCart={handleAddToCart}
            />
          )}

          {view === "product-detail" && selectedProduct && (
            <ProductDetails
              key="details"
              product={selectedProduct}
              onBack={() => setView("products")}
              onAddToCart={handleAddToCart}
              onSelectProduct={handleSelectProduct}
            />
          )}

          {view === "tracking" && (
            <OrderTracking key="tracking" ordersList={ordersList} />
          )}

          {view === "profile" && (
            <ProfileDashboard
              key="profile"
              profile={userProfile}
              orders={ordersList}
              onUpdateProfile={handleUpdateProfile}
              onLogout={handleLogout}
            />
          )}

          {view === "login" && (
            <Login
              key="login"
              setView={setView}
              onLoginSuccess={handleLoginSuccess}
            />
          )}

          {view === "register" && (
            <Register
              key="register"
              setView={setView}
              onRegisterSuccess={handleRegisterSuccess}
            />
          )}

          {view === "contact" && <ContactUs key="contact" />}

          {view === "about" && <AboutUs key="about" />}

          {view === "policies" && <Policies key="policies" />}
        </AnimatePresence>
      </main>

      {/* Sophisticated bottom footer */}
      <Footer setView={setView} />
    </div>
  );
}
