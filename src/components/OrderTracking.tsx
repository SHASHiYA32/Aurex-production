import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  MapPin,
  Calendar,
  ClipboardList,
  CheckCircle2,
  CircleDot,
  RefreshCw,
} from "lucide-react";
import { Order } from "../app/types";

interface OrderTrackingProps {
  ordersList: Order[];
  key?: string;
}

export default function OrderTracking({ ordersList }: OrderTrackingProps) {
  const [searchId, setSearchId] = useState(ordersList[0]?.id || "AX-9824");
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(
    ordersList.find((o) => o.id.toLowerCase() === searchId.toLowerCase()) ||
      ordersList[0] ||
      null,
  );
  const [feedback, setFeedback] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    const found = ordersList.find(
      (o) => o.id.toLowerCase() === searchId.trim().toLowerCase(),
    );
    if (found) {
      setSearchedOrder(found);
      setFeedback("");
    } else {
      setSearchedOrder(null);
      setFeedback(
        `Botanical Order tracking record "${searchId}" could not be located in local ledger.`,
      );
    }
  };

  const handleQuickLoad = (order: Order) => {
    setSearchId(order.id);
    setSearchedOrder(order);
    setFeedback("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-4xl px-4 py-8 sm:px-8 space-y-10 text-left"
    >
      {/* Intro Header */}
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-white">
          Order Tracking
        </h1>
        <p className="text-sm text-gray-400 max-w-xl font-sans">
          Audit fulfillment parameters and herbal transit pipelines in
          real-time. Simply supply your aurex purchase credential below.
        </p>
      </div>

      {/* Lookup Bar */}
      <div className="rounded-3xl glass-panel p-5 border border-white/10 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-3">
          <div className="relative flex-1">
            <ClipboardList className="absolute left-4 top-3.5 h-4.5 w-4.5 text-gray-400" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="e.g. AX-9824"
              className="w-full rounded-2xl bg-black/40 border border-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-purple transition-all font-mono uppercase font-bold tracking-wider"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="rounded-2xl bg-brand-purple px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-purple/10 hover:bg-brand-purple/90 transition-all flex items-center space-x-1.5"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Track</span>
          </motion.button>
        </form>

        {/* Dynamic Helpful Quick Links for default active tracking */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5 text-xs text-gray-500">
          <span>Active Ledger:</span>
          {ordersList.map((ord) => (
            <button
              key={ord.id}
              onClick={() => handleQuickLoad(ord)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold border transition ${
                searchedOrder?.id === ord.id
                  ? "bg-brand-purple/10 border-brand-purple text-brand-purple"
                  : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {ord.id}
            </button>
          ))}
        </div>
      </div>

      {/* Main Order Details Display */}
      <AnimatePresence mode="wait">
        {feedback ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-pink-500/10 bg-pink-500/5 p-6 text-center text-sm text-pink-400"
          >
            {feedback}
          </motion.div>
        ) : searchedOrder ? (
          <motion.div
            key={searchedOrder.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Meta statistics bar */}
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4 rounded-2xl bg-white/5 border border-white/5 p-4 font-sans text-xs">
              <div className="space-y-1">
                <span className="text-gray-500 font-mono block">
                  CONSIGNMENT CODE
                </span>
                <span className="font-mono text-white font-bold text-sm">
                  {searchedOrder.id}
                </span>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4">
                <span className="text-gray-500 font-mono block">
                  SHIPMENT CARRIER
                </span>
                <span className="text-white font-semibold text-sm">
                  DHL Express Priority
                </span>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4">
                <span className="text-gray-500 font-mono block">
                  WAYBILL TRACKING
                </span>
                <span className="font-mono text-brand-purple font-medium text-xs truncate block max-w-[150px]">
                  {searchedOrder.trackingNumber}
                </span>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4">
                <span className="text-gray-500 font-mono block">
                  ESTIMATED DELIVERY
                </span>
                <span className="text-brand-cyan font-semibold text-sm flex items-center space-x-1">
                  <Calendar className="h-3.5 w-3.5 inline mr-1" />
                  <span>{searchedOrder.estimatedDelivery}</span>
                </span>
              </div>
            </div>

            {/* Vertical Milestones Timeline Map */}
            <div className="grid gap-8 md:grid-cols-12">
              {/* Left Column: Timeline progression */}
              <div className="md:col-span-8 rounded-3xl glass-panel p-6 border border-white/10 space-y-6">
                <h3 className="font-display text-sm font-bold text-brand-cyan uppercase tracking-wider">
                  Fulfillment Timeline Progress
                </h3>

                <div className="relative pl-6 space-y-8">
                  {/* Vertical Line */}
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/10" />

                  {searchedOrder.timeline.map((step, idx) => {
                    const isCompleted = step.completed;
                    const nextStepIncomplete = searchedOrder.timeline[idx + 1]
                      ? !searchedOrder.timeline[idx + 1].completed
                      : false;
                    const isActive = isCompleted && nextStepIncomplete;

                    return (
                      <div
                        key={idx}
                        className="relative flex items-start space-x-4"
                      >
                        {/* Timeline node bullet */}
                        <div className="absolute -left-5 top-1 z-10">
                          {isCompleted ? (
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-950 border border-brand-purple">
                              <CheckCircle2 className="h-4 w-4 text-brand-purple" />
                            </div>
                          ) : (
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-950 border border-white/15">
                              <CircleDot className="h-3 w-3 text-gray-600" />
                            </div>
                          )}

                          {/* Pulsing overlay for active tracking point */}
                          {isActive && (
                            <div className="absolute top-0 -left-px h-5 w-5 rounded-full bg-brand-cyan/20 animate-ping" />
                          )}
                        </div>

                        <div className="text-left space-y-1 font-sans">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h4
                              className={`text-sm font-bold ${isCompleted ? "text-white" : "text-gray-500"}`}
                            >
                              {step.status}
                            </h4>
                            <span className="font-mono text-[10px] text-brand-purple font-semibold">
                              {step.time}
                            </span>
                          </div>
                          <p
                            className={`text-xs ${isCompleted ? "text-gray-400" : "text-gray-600"}`}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Ordered Items recap */}
              <div className="md:col-span-4 space-y-4">
                {/* Destination Location Card */}
                <div className="rounded-2xl bg-white/5 border border-white/5 p-4 space-y-3 font-sans">
                  <div className="flex items-center space-x-2 text-brand-cyan font-semibold text-xs">
                    <MapPin className="h-4 w-4" />
                    <span>CARRIER SHIPMENT DESTINATION</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed pl-6">
                    {searchedOrder.shippingAddress}
                  </p>
                </div>

                {/* Products ordered listing */}
                <div className="rounded-2xl bg-white/5 border border-white/5 p-4 space-y-3">
                  <span className="text-xs font-mono text-gray-500 block uppercase tracking-wider">
                    Audit Manifest
                  </span>
                  <div className="space-y-3 max-h-[220px] overflow-y-auto">
                    {searchedOrder.items.map((item, index) => (
                      <div key={index} className="flex space-x-3 items-center">
                        <img
                          src={item.image}
                          alt=""
                          className="h-10 w-10 rounded bg-slate-900 object-cover border border-white/5"
                        />
                        <div className="flex-1 text-left">
                          <h5 className="text-xs font-bold text-white truncate max-w-[140px]">
                            {item.productName}
                          </h5>
                          <span className="font-mono text-[10px] text-gray-400">
                            ${item.price} x {item.quantity}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/5 pt-2 flex justify-between text-xs font-mono">
                    <span className="text-gray-500">DECLARED VALUE</span>
                    <span className="font-bold text-brand-cyan">
                      ${searchedOrder.totalAmount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="py-12 text-center text-gray-500">
            No active tracked consignments. Submit an order in checkout to
            populate the tracked state.
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
