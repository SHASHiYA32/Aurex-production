import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, ChevronDown, Check, Sparkles } from 'lucide-react';
import { Product } from '../app/types';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

interface LatestArrivalsProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, selectedOptions: { [key: string]: string }) => void;
  key?: string;
}

type CategoryType = 'All' | 'Skincare' | 'Cleansers' | 'Hair Care' | 'Body Care' | 'Lip Care';
type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export default function LatestArrivals({ onSelectProduct, onAddToCart }: LatestArrivalsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [activeSort, setActiveSort] = useState<SortOption>('featured');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  const categories: CategoryType[] = ['All', 'Skincare', 'Cleansers', 'Hair Care', 'Body Care', 'Lip Care'];

  const sortOptionsList = [
    { value: 'featured', label: 'Curated Excellence' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Assessment' }
  ];

  // Process sorting & filtering
  const processedProducts = useMemo(() => {
    let list = [...PRODUCTS];

    // Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Category filter
    if (activeCategory !== 'All') {
      list = list.filter(p => p.category === activeCategory);
    }

    // Sorting
    if (activeSort === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (activeSort === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      // featured - sorts featured items first, then new
      list.sort((a, b) => {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return 0;
      });
    }

    return list;
  }, [searchQuery, activeCategory, activeSort]);

  const activeSortLabel = sortOptionsList.find(opt => opt.value === activeSort)?.label || 'Sort';

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-8 space-y-8">
      {/* Search & Sort Panel Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-3xl glass-panel p-4 border border-white/10">
        
        {/* Live Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search herbal inventory and formulations..."
            className="w-full rounded-2xl bg-black/40 border border-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/20 transition-all font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-3.5 text-xs text-gray-500 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Categories Scroller & Sorting Combo */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Sorting Dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
              className="flex items-center space-x-2 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-brand-cyan" />
              <span>{activeSortLabel}</span>
              <ChevronDown className={`h-3 w-3 transition-transform ${sortDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {sortDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setSortDropdownOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 z-20 w-52 rounded-2xl bg-slate-950 border border-white/10 p-1.5 shadow-2xl overflow-hidden"
                  >
                    {sortOptionsList.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setActiveSort(opt.value as SortOption);
                          setSortDropdownOpen(false);
                        }}
                        className={`w-full rounded-xl px-3 py-2 text-left text-xs font-medium flex items-center justify-between transition ${
                          activeSort === opt.value 
                            ? 'bg-brand-purple/10 text-white font-semibold' 
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {activeSort === opt.value && <Check className="h-3.5 w-3.5 text-brand-purple" />}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Category Pills Scroller */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1.5 scrollbar-none text-left">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-2 rounded-xl text-xs font-semibold font-display transition-all border ${
                isActive 
                  ? 'bg-gradient-to-r from-brand-purple to-brand-cyan border-transparent text-white shadow-md' 
                  : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/15 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{cat}</span>
              {isActive && (
                <motion.div 
                  layoutId="categoryPulse" 
                  className="absolute -inset-px rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan -z-10 opacity-30 blur"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic Products Grid */}
      <AnimatePresence mode="popLayout">
        {processedProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center space-y-4"
          >
            <Sparkles className="h-10 w-10 text-gray-600 animate-spin" />
            <div>
              <p className="text-white font-bold text-lg">No botanical products found matching criteria</p>
              <p className="text-gray-400 text-sm mt-1">Refine your queries or adjust selected filter matrices.</p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
                setActiveSort('featured');
              }}
              className="mt-2 text-xs font-mono font-semibold text-brand-purple hover:text-brand-cyan transition"
            >
              RESET ALL MATRICES
            </button>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left"
          >
            {processedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}