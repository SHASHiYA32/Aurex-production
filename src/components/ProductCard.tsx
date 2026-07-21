import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Eye, ArrowUpRight } from 'lucide-react';
import { Product } from '../app/types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, selectedOptions: { [key: string]: string }) => void;
  key?: string;
}

export default function ProductCard({ product, onSelect, onAddToCart }: ProductCardProps) {
  // Select first choice of each option as default for quick add
  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultOptions: { [key: string]: string } = {};
    product.options.forEach(opt => {
      defaultOptions[opt.name] = opt.choices[0];
    });
    onAddToCart(product, defaultOptions);
  };

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      onClick={() => onSelect(product)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl glass-card p-4 flex flex-col justify-between h-full"
    >
      <div>
        {/* Card Header (Image, Badges) */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-950/40">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          
          {/* Gradients to shadow-down text on image */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Badges container */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
            {product.isNew && (
              <span className="rounded-md bg-brand-cyan px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-black uppercase">
                NEW
              </span>
            )}
            {discountPercent > 0 && (
              <span className="rounded-md bg-brand-pink px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-white uppercase">
                -{discountPercent}%
              </span>
            )}
            {product.stockStatus === 'Low Stock' && (
              <span className="rounded-md bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-amber-400 uppercase">
                LOW STOCK
              </span>
            )}
          </div>

          {/* Quick Hover Controls Overlay */}
          <div className="absolute inset-0 flex items-center justify-center space-x-2 bg-slate-950/40 opacity-0 group-hover:opacity-100 backdrop-blur-[3px] transition-all duration-300">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(product);
              }}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-950 shadow-lg hover:bg-brand-purple hover:text-white transition-colors"
            >
              <Eye className="h-5 w-5" />
            </motion.button>
            
            {product.stockStatus !== 'Out of Stock' && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleQuickAdd}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple text-white shadow-lg hover:bg-brand-cyan hover:text-black transition-colors"
              >
                <ShoppingCart className="h-5 w-5" />
              </motion.button>
            )}
          </div>
        </div>

        {/* Category & Rating */}
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
            {product.category}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-mono text-xs text-gray-300 font-medium">{product.rating}</span>
          </div>
        </div>

        {/* Title, description summary */}
        <div className="mt-1.5 text-left">
          <h3 className="font-display text-base font-bold text-white group-hover:text-brand-purple transition-colors flex items-center justify-between">
            <span>{product.name}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 text-brand-purple transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-gray-400 leading-normal">
            {product.tagline}
          </p>
        </div>
      </div>

      {/* Footer / Price & Call To Action */}
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-baseline space-x-2">
          <span className="font-mono text-base font-bold text-white">${product.price}</span>
          {product.originalPrice && (
            <span className="font-mono text-xs text-gray-500 line-through">${product.originalPrice}</span>
          )}
        </div>
        
        <span className="text-[11px] font-mono font-medium text-brand-purple group-hover:text-brand-cyan transition-colors">
          View Masterpiece
        </span>
      </div>
    </motion.div>
  );
}
