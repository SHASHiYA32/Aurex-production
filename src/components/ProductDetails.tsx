import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Star, Check, Truck, ShieldCheck, Heart, ShoppingBag, Send, User } from 'lucide-react';
import { Product, Review } from '../app/types';
import { PRODUCTS } from '../data/products';

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, selectedOptions: { [key: string]: string }) => void;
  onSelectProduct: (product: Product) => void;
  key?: string;
}

export default function ProductDetails({
  product,
  onBack,
  onAddToCart,
  onSelectProduct
}: ProductDetailsProps) {
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});
  const [activeTab, setActiveTab] = useState<'info' | 'features' | 'specs'>('info');
  const [isWished, setIsWished] = useState(false);

  // User review input state
  const [userReviews, setUserReviews] = useState<Review[]>(product.reviews);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSuccessMessage, setReviewSuccessMessage] = useState(false);

  // Sync state when product shifts
  useEffect(() => {
    setActiveImage(product.images[0]);
    setUserReviews(product.reviews);
    
    // Set default option states
    const defaults: { [key: string]: string } = {};
    product.options.forEach(opt => {
      defaults[opt.name] = opt.choices[0];
    });
    setSelectedOptions(defaults);
    setReviewSuccessMessage(false);
  }, [product]);

  const handleOptionSelect = (optionName: string, choice: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionName]: choice
    }));
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: newReviewAuthor,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      comment: newReviewComment,
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop'
    };

    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    
    setNewReviewAuthor('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setReviewSuccessMessage(true);

    setTimeout(() => setReviewSuccessMessage(false), 4000);
  };

  const handleAddToCartClick = () => {
    onAddToCart(product, selectedOptions);
  };

  // Recommendations: products in the same category or random featured, excluding current
  const recommendations = PRODUCTS
    .filter(p => p.id !== product.id)
    .slice(0, 3);

  // Compute rating percentage
  const totalStars = userReviews.reduce((sum, r) => sum + r.rating, 0);
  const avgStars = userReviews.length > 0 ? (totalStars / userReviews.length).toFixed(1) : product.rating;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-7xl px-4 py-8 sm:px-8 space-y-12"
    >
      {/* Navigation Line */}
      <div className="flex items-center justify-between">
        <motion.button
          whileHover={{ x: -4 }}
          onClick={onBack}
          className="flex items-center space-x-2 text-sm font-medium text-gray-400 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </motion.button>
        <span className="font-mono text-xs text-gray-600">PRODUCT ID: {product.id}</span>
      </div>

      {/* Main product structure */}
      <div className="grid gap-8 lg:grid-cols-12">
        
        {/* Left Side: Dynamic Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative overflow-hidden rounded-3xl glass-panel p-2 shadow-xl">
            <div className="relative overflow-hidden rounded-2xl bg-slate-950 aspect-[4/3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  src={activeImage}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Thumbnails list */}
          {product.images.length > 1 && (
            <div className="flex space-x-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-slate-900 border transition ${
                    activeImage === img ? 'border-brand-purple' : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                  {activeImage === img && (
                    <div className="absolute inset-0 bg-brand-purple/10" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Options & Actions */}
        <div className="lg:col-span-6 space-y-6 text-left">
          
          {/* Header Metadata */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="rounded bg-white/5 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-brand-purple uppercase">
                {product.category}
              </span>
              {product.stockStatus === 'In Stock' ? (
                <span className="text-xs text-emerald-400 flex items-center space-x-1 font-mono">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping inline-block mr-1" />
                  In Stock
                </span>
              ) : (
                <span className="text-xs text-amber-400 font-mono">Low Stock</span>
              )}
            </div>

            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{product.name}</h1>
            <p className="text-sm text-gray-400 font-sans italic">{product.tagline}</p>
          </div>

          {/* Pricing Row */}
          <div className="flex items-baseline space-x-3 rounded-2xl bg-white/5 border border-white/5 p-4 justify-between">
            <div className="flex items-baseline space-x-3">
              <span className="font-mono text-3xl font-bold text-brand-cyan">${product.price}</span>
              {product.originalPrice && (
                <span className="font-mono text-base text-gray-500 line-through">${product.originalPrice}</span>
              )}
            </div>
            <div className="flex items-center space-x-1 bg-white/5 px-2.5 py-1 rounded-lg">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-mono text-sm text-white font-medium">{avgStars}</span>
              <span className="text-xs text-gray-500 font-mono">({userReviews.length})</span>
            </div>
          </div>

          {/* Description summary */}
          <p className="text-sm text-gray-300 leading-relaxed font-sans">
            {product.description}
          </p>

          {/* Interactive Custom options selectors */}
          {product.options.map((opt) => (
            <div key={opt.name} className="space-y-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">{opt.name}</span>
              <div className="flex flex-wrap gap-2">
                {opt.choices.map((choice) => {
                  const isSelected = selectedOptions[opt.name] === choice;
                  return (
                    <button
                      key={choice}
                      onClick={() => handleOptionSelect(opt.name, choice)}
                      className={`relative px-4 py-2 text-xs font-medium rounded-xl border transition-all ${
                        isSelected 
                          ? 'bg-brand-purple/10 border-brand-purple text-white shadow-md shadow-brand-purple/10' 
                          : 'border-white/10 text-gray-400 bg-transparent hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <motion.span 
                          layoutId={`outline-${opt.name}`}
                          className="absolute inset-0 rounded-xl border border-brand-purple"
                        />
                      )}
                      <span className="relative flex items-center space-x-1">
                        {isSelected && <Check className="h-3.5 w-3.5 text-brand-purple" />}
                        <span>{choice}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Action Row */}
          <div className="flex flex-wrap gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCartClick}
              className="flex-1 flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan py-4 font-semibold text-white shadow-lg shadow-brand-purple/20 transition-all min-w-[200px]"
            >
              <ShoppingBag className="h-5 w-5" />
              <span>Add to Cart</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsWished(!isWished)}
              className={`flex h-14 w-14 items-center justify-center rounded-xl border transition ${
                isWished ? 'border-pink-500 bg-pink-500/10 text-pink-500' : 'border-white/10 bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <Heart className="h-5 w-5" fill={isWished ? 'currentColor' : 'none'} />
            </motion.button>
          </div>

          {/* Support Badges */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
            <div className="flex items-center space-x-2.5 text-xs text-gray-400">
              <Truck className="h-4.5 w-4.5 text-brand-cyan" />
              <span>Free global priority express dispatch</span>
            </div>
            <div className="flex items-center space-x-2.5 text-xs text-gray-400">
              <ShieldCheck className="h-4.5 w-4.5 text-brand-purple" />
              <span>3-year comprehensive warranty</span>
            </div>
          </div>

        </div>
      </div>

      {/* Tabs segment: Info / Features / Specifications */}
      <div className="border-t border-white/5 pt-8">
        <div className="flex space-x-6 border-b border-white/10 pb-px text-left">
          {[
            { id: 'info', label: 'Description' },
            { id: 'features', label: 'Key Features' },
            { id: 'specs', label: 'Specifications' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative pb-3 font-display text-sm font-semibold transition ${
                activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeDetailTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-purple"
                />
              )}
            </button>
          ))}
        </div>

        <div className="py-6 text-left">
          {activeTab === 'info' && (
            <div className="space-y-4 max-w-3xl">
              <p className="text-gray-300 text-sm leading-relaxed">{product.description}</p>
              <p className="text-gray-400 text-xs leading-relaxed">
                Our materials undergo strict acoustic testing, climate simulation, and wear evaluation in our Silicon Valley workshop. We calibrate physical touchweights, mechanical dampening, and illumination output to provide a beautifully balanced focus atmosphere for developers who spend their lives creating.
              </p>
            </div>
          )}

          {activeTab === 'features' && (
            <ul className="grid gap-3 sm:grid-cols-2 max-w-4xl text-sm text-gray-300">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start space-x-2.5">
                  <span className="mt-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-[10px]">
                    ✓
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl rounded-2xl bg-white/5 border border-white/5 overflow-hidden text-sm">
              <table className="min-w-full divide-y divide-white/5 font-sans">
                <tbody className="divide-y divide-white/5 text-gray-300">
                  {product.specs.map((spec, i) => (
                    <tr key={i} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-mono text-xs text-gray-500 uppercase tracking-wider w-1/3">{spec.name}</td>
                      <td className="px-6 py-4 text-white font-medium">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Review Composer Section with Rating aggregation */}
      <div className="border-t border-white/5 pt-12 text-left">
        <h2 className="font-display text-2xl font-bold text-white mb-6">Sovereign Feedback Matrix</h2>
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* Real-time Review Form Column */}
          <div className="lg:col-span-5 space-y-4 rounded-3xl glass-panel p-6 border border-white/10">
            <h3 className="font-display text-base font-bold text-brand-cyan mb-2">Authorize Review</h3>
            
            <form onSubmit={handleAddReviewSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-mono">YOUR NAME</label>
                <input
                  type="text"
                  required
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  className="w-full rounded-xl glass-input px-4 py-3 text-sm"
                  placeholder="e.g. Satoshi Nakamoto"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-mono block">RATING ASSESSMENT</label>
                <div className="flex space-x-1.5 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReviewRating(star)}
                      className="p-1 focus:outline-none transition"
                    >
                      <Star 
                        className={`h-6 w-6 ${
                          star <= newReviewRating 
                            ? 'fill-amber-400 text-amber-400' 
                            : 'text-gray-600 hover:text-amber-300'
                        }`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400 font-mono">CRITIQUE COMMENTARY</label>
                <textarea
                  required
                  rows={3}
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full rounded-xl glass-input px-4 py-3 text-sm resize-none"
                  placeholder="Critique comfort, performance, switches, or engineering layout..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan py-3 text-sm font-semibold text-white shadow-lg shadow-brand-purple/10 flex items-center justify-center space-x-2"
              >
                <Send className="h-4 w-4" />
                <span>Submit Assessment</span>
              </motion.button>
            </form>

            <AnimatePresence>
              {reviewSuccessMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-400 font-medium text-center"
                >
                  Feedback submitted! Verification node confirmed.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Feedback Display Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-display text-base font-bold text-white">Verified Customer Logbook</h3>
              <span className="text-xs font-mono text-gray-500">{userReviews.length} record(s)</span>
            </div>

            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
              {userReviews.map((rev) => (
                <div 
                  key={rev.id} 
                  className="rounded-2xl bg-white/5 border border-white/5 p-4 space-y-2.5 hover:border-white/10 transition text-left"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-purple/10 border border-brand-purple/20 text-brand-purple">
                        <User className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{rev.author}</h4>
                        <span className="font-mono text-[10px] text-gray-500">{rev.date}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          className={`h-3 w-3 ${s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-700'}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Dynamic Recommendation Block */}
      <div className="border-t border-white/5 pt-12 text-left">
        <h2 className="font-display text-2xl font-bold text-white mb-6">Recommended Systems</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((rec) => {
            return (
              <div 
                key={rec.id}
                onClick={() => onSelectProduct(rec)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl glass-card p-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
                    <img src={rec.images[0]} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500">{rec.category}</span>
                    <h3 className="font-display text-base font-bold text-white group-hover:text-brand-purple transition-colors">{rec.name}</h3>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between font-mono">
                  <span className="text-sm font-bold text-white">${rec.price}</span>
                  <span className="text-[10px] text-brand-purple group-hover:text-brand-cyan transition-colors font-semibold">VIEW MODEL →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </motion.div>
  );
}
