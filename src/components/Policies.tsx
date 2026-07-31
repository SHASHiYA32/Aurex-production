import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  FileText,
  ChevronDown,
} from "lucide-react";

export default function Policies() {
  const [activeTab, setActiveTab] = useState<
    "shipping" | "returns" | "privacy" | "terms"
  >("shipping");
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const policySections = [
    { id: "shipping", label: "Shipping Escrow", icon: Truck },
    { id: "returns", label: "Global Return Matrix", icon: RotateCcw },
    { id: "privacy", label: "Privacy Protocols", icon: ShieldCheck },
    { id: "terms", label: "Terms of Service", icon: FileText },
  ];

  const shippingFAQs = [
    {
      q: "Which shipping carriers do you coordinate with?",
      a: "We coordinate exclusively with DHL Express Priority and FedEx International Courier to guarantee temperature and vibration-controlled delivery of high-precision organic skincare formulas and botanical extracts.",
    },
    {
      q: "Do you ship to military mailboxes or global outposts?",
      a: "Yes, we provide tracked logistics to any localized APO/FPO or standard international address. Custom tariff clearance files are prepared by our logistics team and included automatically.",
    },
  ];

  const returnFAQs = [
    {
      q: "What is your refund timeframe?",
      a: 'We offer a 30-day "No-Questions-Asked" return policy on standard botanical products. Items must be returned in original sealed packaging with matching components.',
    },
    {
      q: "Can I return opened or used skincare formulas?",
      a: "Individually opened or used herbal oils and serums are subject to a 10% re-inspection fee due to hygiene and safety testing procedures.",
    },
  ];

  const faqs = activeTab === "shipping" ? shippingFAQs : returnFAQs;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-5xl px-4 py-8 sm:px-8 space-y-10 text-left"
    >
      {/* Intro Header */}
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-white">
          Sovereign Legalities
        </h1>
        <p className="text-sm text-gray-400 max-w-xl font-sans">
          Review our logistical policies, returns architecture, database
          confidentiality measures, and terms of service.
        </p>
      </div>

      {/* Policy Tabs */}
      <div className="grid gap-8 md:grid-cols-12">
        {/* Left Side: tab controls */}
        <div className="md:col-span-4 flex flex-col space-y-2">
          {policySections.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => {
                  setActiveTab(sec.id as any);
                  setExpandedFAQ(null);
                }}
                className={`flex items-center space-x-3 rounded-2xl px-4 py-3.5 text-left text-sm font-semibold transition border ${
                  isActive
                    ? "bg-brand-purple/15 border-brand-purple text-white shadow-lg"
                    : "bg-white/5 border-white/5 text-gray-400 hover:border-white/10 hover:text-white hover:bg-white/10"
                }`}
              >
                <Icon
                  className={`h-4.5 w-4.5 ${isActive ? "text-brand-cyan" : "text-gray-500"}`}
                />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Side: Tab details */}
        <div className="md:col-span-8 rounded-3xl glass-panel p-6 border border-white/10 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === "shipping" && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white flex items-center space-x-2">
                  <Truck className="h-5 w-5 text-brand-cyan" />
                  <span>Logistical Shipping Protocols</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                  Every aurex creation is hand-packed inside
                  temperature-controlled vapor-barrier envelopes and dual-wall
                  thick corrugated cardboard containers. Standard formulation
                  orders ship within 24 hours of ledger confirmation.
                </p>
                <div className="rounded-xl bg-white/5 border border-white/5 p-4 text-xs space-y-2">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-mono">
                      NORTH AMERICA DELIVERY
                    </span>
                    <span className="text-brand-cyan font-medium">
                      1-3 Business Days
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500 font-mono">
                      EUROPE / ASIA PACIFIC
                    </span>
                    <span className="text-brand-cyan font-medium">
                      3-5 Business Days
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 font-mono">
                      INSURED COVER VALUE
                    </span>
                    <span className="text-brand-purple font-medium">
                      Up to $10,000 USD
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "returns" && (
              <motion.div
                key="returns"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white flex items-center space-x-2">
                  <RotateCcw className="h-5 w-5 text-brand-cyan" />
                  <span>Bespoke Handover Returns</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                  We stand by our purity standards. If your botanical formula
                  does not match your skin's balance, you may initiate a return
                  shipment. We provide printable pre-paid waybills for standard
                  courier pickup.
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Notice: Special commission skincare batches or customized
                  herbal extractions are checked under strict laboratory
                  guidelines before refunds are authorized.
                </p>
              </motion.div>
            )}

            {activeTab === "privacy" && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5 text-brand-cyan" />
                  <span>Confidentiality & Cryptographic Ledger</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                  Your purchase credentials and credit card metrics are
                  encrypted at rest using AES-256 protocols and handled via
                  PCI-DSS Compliant gateway nodes. We never sell, track, or
                  share customer emails.
                </p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Our application is fully offline-first compliant, utilizing
                  local storage layers for tracking cart and profile metadata.
                </p>
              </motion.div>
            )}

            {activeTab === "terms" && (
              <motion.div
                key="terms"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-brand-cyan" />
                  <span>Vendor Agreement Framework</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                  By commissioning organic skincare or wellness collections from
                  aurex, you acknowledge that natural formulas require proper
                  storage away from direct sunlight. Botanical concentrations
                  naturally vary by seasonal harvest.
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  We are not responsible for product degradation resulting from
                  improper storage conditions outside our recommended
                  temperature range. Take caution to keep bottles tightly
                  sealed!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collapsible FAQ sections */}
          {(activeTab === "shipping" || activeTab === "returns") && (
            <div className="border-t border-white/5 pt-6 space-y-3">
              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest text-left">
                Frequently Audited Queries
              </h4>
              {faqs.map((faq, index) => {
                const isOpen = expandedFAQ === index;
                return (
                  <div
                    key={index}
                    className="rounded-xl border border-white/5 bg-slate-900/40 overflow-hidden"
                  >
                    <div
                      onClick={() => setExpandedFAQ(isOpen ? null : index)}
                      className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition"
                    >
                      <span className="text-xs font-bold text-white text-left">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="border-t border-white/5 bg-slate-950/20 text-left"
                        >
                          <p className="p-4 text-xs text-gray-400 leading-relaxed font-sans">
                            {faq.a}
                          </p>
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
    </motion.div>
  );
}
