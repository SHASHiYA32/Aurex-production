import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Order } from '../app/types';
import { CreditCard, Minus, Plus, ShoppingBag, Sparkles, Trash2, Truck, X } from 'lucide-react';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckoutComplete: (newOrder: Order) => void;
  userAddress: string;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutComplete,
  userAddress
}: CartSidebarProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [fullName, setFullName] = useState('Devon Carter');
  const [deliveryAddress, setDeliveryAddress] = useState(userAddress);
  const [cardName, setCardName] = useState('Devon Carter');
  const [cardNumber, setCardNumber] = useState('4111 •••• •••• 9820');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('109');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newOrderNum, setNewOrderNum] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingThreshold = 400;
  const isFreeShipping = subtotal >= shippingThreshold;
  const shippingCost = isFreeShipping || subtotal === 0 ? 0 : 25;
  const estimatedTax = Math.round(subtotal * 0.08);
  const total = subtotal + shippingCost + estimatedTax;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate payment transaction
    setTimeout(() => {
      const orderId = `DS-${Math.floor(1000 + Math.random() * 9000)}`;
      const trackingNumber = `TRK-${Math.floor(100000000 + Math.random() * 900000000)}-US`;
      
      const newOrder: Order = {
        id: orderId,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        status: 'Processing',
        items: cart.map(item => ({
          productName: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.images[0]
        })),
        totalAmount: total,
        trackingNumber: trackingNumber,
        estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        shippingAddress: deliveryAddress,
        timeline: [
          { status: 'Order Confirmed', description: 'Your order was placed successfully and secure payment has been verified.', time: 'Just Now', completed: true },
          { status: 'Assembling & Inspection', description: 'Product QA division verified item and mechanical components.', time: 'In Progress', completed: false },
          { status: 'Shipped', description: 'Dispatched through global priority post carrier.', time: 'Pending', completed: false },
          { status: 'Out for Delivery', description: 'Consignment routing locally.', time: 'Pending', completed: false },
          { status: 'Delivered', description: 'Handover at recipient address.', time: 'Pending', completed: false }
        ]
      };

      setNewOrderNum(orderId);
      setIsSubmitting(false);
      setCheckoutStep('success');
      onCheckoutComplete(newOrder);
    }, 1500);
  };

  const resetSidebar = () => {
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetSidebar}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex h-full w-full max-w-md flex-col bg-slate-950/95 backdrop-blur-xl border-l border-white/10 text-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="h-5 w-5 text-brand-purple" />
                <h2 className="font-display text-lg font-bold">
                  {checkoutStep === 'cart' && 'Your Cart'}
                  {checkoutStep === 'checkout' && 'Secure Checkout'}
                  {checkoutStep === 'success' && 'Order Received!'}
                </h2>
              </div>
              <button
                onClick={resetSidebar}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Step 1: Cart Listing */}
            {checkoutStep === 'cart' && (
              <>
                {/* Scrollable Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-center">
                      <ShoppingBag className="h-12 w-12 text-gray-600 mb-4 stroke-1 animate-bounce" />
                      <p className="text-gray-400 font-medium">Your cart is currently empty</p>
                      <button
                        onClick={onClose}
                        className="mt-4 text-sm font-semibold text-brand-purple hover:text-brand-cyan transition"
                      >
                        Start adding tools →
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Free Shipping Progress Indicator */}
                      <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                        <div className="flex items-center space-x-2.5 text-xs text-gray-300">
                          <Truck className="h-4 w-4 text-brand-cyan" />
                          <span>
                            {isFreeShipping 
                              ? "You've unlocked free Priority Express shipping!" 
                              : `Add $${shippingThreshold - subtotal} more for free priority express shipping.`
                            }
                          </span>
                        </div>
                        <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((subtotal / shippingThreshold) * 100, 100)}%` }}
                            className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan"
                          />
                        </div>
                      </div>

                      {/* Items loop */}
                      <AnimatePresence initial={false}>
                        {cart.map((item, idx) => (
                          <motion.div
                            key={`${item.product.id}-${idx}`}
                            initial={{ opacity: 0, height: 0, y: 15 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="flex space-x-4 rounded-xl bg-white/5 border border-white/5 p-3 hover:border-white/10 transition">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="h-16 w-16 rounded-lg object-cover bg-slate-900"
                              />
                              <div className="flex-1 text-left">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <h4 className="text-sm font-semibold text-white">{item.product.name}</h4>
                                    {/* Option Chips */}
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {Object.entries(item.selectedOptions).map(([optName, optVal]) => (
                                        <span 
                                          key={optName} 
                                          className="rounded bg-white/5 border border-white/5 px-1.5 py-0.5 text-[9px] font-mono text-gray-400"
                                        >
                                          {optVal}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => onRemoveItem(idx)}
                                    className="p-1 text-gray-500 hover:text-brand-pink transition"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>

                                <div className="mt-3 flex items-center justify-between">
                                  {/* Quantity adjustor */}
                                  <div className="flex items-center space-x-2 rounded-lg bg-black/40 border border-white/10 p-1">
                                    <button
                                      disabled={item.quantity <= 1}
                                      onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                                      className="p-1 text-gray-400 hover:text-white disabled:opacity-30 transition"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="font-mono text-xs font-bold w-5 text-center">{item.quantity}</span>
                                    <button
                                      onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                                      className="p-1 text-gray-400 hover:text-white transition"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>

                                  <span className="font-mono text-sm font-bold text-brand-cyan">
                                    ${item.product.price * item.quantity}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </>
                  )}
                </div>

                {/* Footer Subtotal / Actions */}
                {cart.length > 0 && (
                  <div className="border-t border-white/10 bg-slate-950/80 p-6 space-y-4">
                    <div className="space-y-1.5 font-sans">
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>Items Subtotal</span>
                        <span className="font-mono text-sm text-gray-300">${subtotal}</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>Priority Express Shipping</span>
                        <span className="font-mono text-sm text-gray-300">
                          {shippingCost === 0 ? 'FREE' : `$${shippingCost}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>Est. Regulatory Duty / Tax (8%)</span>
                        <span className="font-mono text-sm text-gray-300">${estimatedTax}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/5">
                        <span>Grand Total</span>
                        <span className="font-mono text-base text-brand-cyan">${total}</span>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCheckoutStep('checkout')}
                      className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan py-4 font-semibold text-white shadow-lg shadow-brand-purple/20 transition-all"
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>Proceed to Checkout</span>
                    </motion.button>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Checkout Form */}
            {checkoutStep === 'checkout' && (
              <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col justify-between overflow-hidden">
                <div className="flex-1 overflow-y-auto p-6 space-y-5 text-left">
                  <h3 className="font-display text-sm font-bold text-brand-purple uppercase tracking-wider mb-2">Delivery Credentials</h3>
                  
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-400 font-mono">RECIPIENT FULL NAME</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm"
                      placeholder="e.g. Devon Carter"
                    />
                  </div>

                  {/* Shipping Address */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-400 font-mono">DELIVERY DESTINATION ADDRESS</label>
                    <textarea
                      required
                      rows={2}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm resize-none"
                      placeholder="Street, Suite, City, State, ZIP"
                    />
                  </div>

                  <h3 className="font-display text-sm font-bold text-brand-cyan uppercase tracking-wider mt-4 mb-2">Secure Sovereign Payment</h3>

                  {/* Card Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-400 font-mono">CARDHOLDER NAME</label>
                    <input
                      type="text"
                      required
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm"
                    />
                  </div>

                  {/* Card Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-400 font-mono">CREDIT CARD NUMBER</label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full rounded-xl glass-input px-4 py-3 text-sm font-mono"
                    />
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-gray-400 font-mono">EXPIRATION</label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full rounded-xl glass-input px-4 py-3 text-sm font-mono"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-gray-400 font-mono">SECURE CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        required
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full rounded-xl glass-input px-4 py-3 text-sm font-mono text-center"
                        placeholder="•••"
                      />
                    </div>
                  </div>
                </div>

                {/* Submitting Actions */}
                <div className="border-t border-white/10 bg-slate-950/80 p-6 space-y-4">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-400">Total charge</span>
                    <span className="font-mono text-base font-bold text-brand-cyan">${total}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => setCheckoutStep('cart')}
                      className="rounded-xl border border-white/10 py-3 text-sm font-semibold hover:bg-white/5 transition disabled:opacity-50"
                    >
                      Back to Cart
                    </button>
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative rounded-xl bg-brand-purple py-3 text-sm font-semibold text-white shadow-lg shadow-brand-purple/20 transition hover:bg-brand-purple/90 flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          <span>Authorizing...</span>
                        </>
                      ) : (
                        <span>Pay ${total}</span>
                      )}
                    </motion.button>
                  </div>
                </div>
              </form>
            )}

            {/* Step 3: Success Screen */}
            {checkoutStep === 'success' && (
              <div className="flex-1 flex flex-col justify-center items-center p-8 text-center space-y-6">
                <motion.div
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1, rotate: [0, 10, -10, 0] }}
                  transition={{ type: 'spring', damping: 15 }}
                  className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan"
                >
                  <Sparkles className="h-10 w-10 animate-pulse" />
                  <div className="absolute -inset-1 rounded-full bg-brand-cyan/20 blur-md opacity-50" />
                </motion.div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-extrabold text-white">Payment Confirmed!</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                    Your sovereign mechanical tools have entered priority fulfillment. 
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-5 w-full text-left font-sans space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">ORDER NUMBER</span>
                    <span className="font-mono text-white font-bold tracking-wider">{newOrderNum}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3">
                    <span className="text-gray-500">ESTIMATED COURIER ARRIVAL</span>
                    <span className="text-brand-cyan font-medium">4 Business Days</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3">
                    <span className="text-gray-500">LOYALTY POINTS AWARDED</span>
                    <span className="text-brand-purple font-mono font-bold">+ {Math.round(total * 10)} pts</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetSidebar}
                  className="w-full rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan py-4 font-semibold text-white shadow-lg shadow-brand-purple/20 transition-all"
                >
                  Return to Storefront
                </motion.button>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
