// Sweet Times 4 All — Packages Section
// No prices on tiles — only in popup. Seasonal first. Bubble category filters.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Star, Phone } from "lucide-react";
import { packages, type Package } from "@/lib/packages";

const categories = [
  { id: "all", label: "All" },
  { id: "seasonal", label: "🌸 Seasonal" },
  { id: "birthday", label: "🎂 Birthday" },
  { id: "graduation", label: "🎓 Graduation" },
];

function PackageModal({ pkg, onClose }: { pkg: Package; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ duration: 0.25 }}
        className="bg-white rounded-3xl overflow-hidden max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={pkg.image} alt={pkg.name} className="w-full h-56 object-cover" style={{ objectPosition: "center top" }} loading="lazy" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-md hover:bg-white transition-colors"
          >
            <X size={16} />
          </button>
          {pkg.badge && (
            <div
              className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow"
              style={{ background: "oklch(0.72 0.22 340)", color: "white", fontFamily: "'Fredoka One', cursive" }}
            >
              {pkg.badge}
            </div>
          )}
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-2xl" style={{ fontFamily: "'Fredoka One', cursive" }}>
                {pkg.emoji} {pkg.name}
              </h3>
              <p className="text-gray-500 text-sm mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>{pkg.tagline}</p>
            </div>
            <div className="text-right flex-shrink-0 ml-4">
              <div
                className="px-4 py-2 rounded-2xl font-bold text-xl"
                style={{ background: "oklch(0.82 0.18 85 / 0.15)", color: "oklch(0.45 0.18 85)", fontFamily: "'Fredoka One', cursive" }}
              >
                ${typeof pkg.price === "number" ? pkg.price.toLocaleString() : pkg.price}
              </div>
              {pkg.priceLabel && <div className="text-xs text-gray-400 mt-1">{pkg.priceLabel}</div>}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="font-bold text-gray-700 mb-3" style={{ fontFamily: "'Fredoka One', cursive" }}>What's Included:</h4>
            <ul className="space-y-2">
              {pkg.includes.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  <Check size={15} className="mt-0.5 flex-shrink-0" style={{ color: "oklch(0.55 0.18 140)" }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {pkg.disclaimer && pkg.disclaimer.length > 0 && (
            <div className="mb-5 p-3 rounded-xl text-xs text-gray-400 space-y-1" style={{ background: "oklch(0.97 0.005 250)", fontFamily: "'Nunito', sans-serif" }}>
              {pkg.disclaimer.map((d, i) => <div key={i}>* {d}</div>)}
            </div>
          )}

          <a
            href="tel:+19724394895"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white transition-all hover:scale-105"
            style={{ background: "oklch(0.72 0.22 340)", fontFamily: "'Fredoka One', cursive", fontSize: "1.05rem" }}
          >
            <Phone size={18} />
            Book This Package — (972) 439-4895
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PackageCard({ pkg, index }: { pkg: Package; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-gray-100"
        onClick={() => setExpanded(true)}
      >
        <div className="relative overflow-hidden">
          <img
            src={pkg.image}
            alt={pkg.name}
            className="w-full h-44 object-cover transition-transform duration-500 hover:scale-105"
            style={{ objectPosition: "center top" }}
            loading="lazy"
          />
          {pkg.badge && (
            <div
              className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow"
              style={{ background: "oklch(0.72 0.22 340)", color: "white", fontFamily: "'Fredoka One', cursive" }}
            >
              {pkg.badge}
            </div>
          )}
          {pkg.featured && (
            <div className="absolute top-3 right-3">
              <Star size={20} fill="oklch(0.82 0.18 85)" color="oklch(0.82 0.18 85)" />
            </div>
          )}
        </div>

        <div className="p-5">
          <h3 className="text-lg leading-tight mb-1" style={{ fontFamily: "'Fredoka One', cursive", color: "oklch(0.18 0.02 250)" }}>
            {pkg.emoji} {pkg.name}
          </h3>

          <p className="text-gray-500 text-xs mb-3 line-clamp-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
            {pkg.tagline}
          </p>

          <ul className="space-y-1 mb-4">
            {pkg.includes.slice(0, 3).map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-gray-500" style={{ fontFamily: "'Nunito', sans-serif" }}>
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "oklch(0.72 0.12 210)" }} />
                {item}
              </li>
            ))}
            {pkg.includes.length > 3 && (
              <li className="text-xs font-semibold" style={{ color: "oklch(0.72 0.22 340)", fontFamily: "'Nunito', sans-serif" }}>
                +{pkg.includes.length - 3} more included...
              </li>
            )}
          </ul>

          <button
            className="w-full py-2.5 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105"
            style={{
              background: "oklch(0.82 0.18 85)",
              color: "oklch(0.15 0.02 85)",
              fontFamily: "'Fredoka One', cursive",
            }}
          >
            View Details & Pricing
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {expanded && <PackageModal pkg={pkg} onClose={() => setExpanded(false)} />}
      </AnimatePresence>
    </>
  );
}

export default function PackagesSection() {
  const [activeCategory, setActiveCategory] = useState("seasonal");

  // Sort: seasonal first, then others
  const allSorted = [
    ...packages.filter((p) => p.category === "seasonal"),
    ...packages.filter((p) => p.category !== "seasonal"),
  ];

  const filtered = activeCategory === "all"
    ? allSorted
    : allSorted.filter((p) => p.category === activeCategory);

  return (
    <section id="packages" className="py-20 bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
            style={{ background: "oklch(0.82 0.18 85 / 0.15)", color: "oklch(0.55 0.18 85)", fontFamily: "'Nunito', sans-serif" }}
          >
            Party Packages
          </div>
          <h2
            style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}
          >
            Everything You Need,
            <br />
            <span style={{ color: "oklch(0.72 0.12 210)" }}>All in One Package</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Tap any package to see what's included and pricing. Designed to deliver maximum fun with zero stress.
          </p>
        </motion.div>

        {/* Bubble Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105"
              style={{
                background: activeCategory === cat.id ? "oklch(0.82 0.18 85)" : "oklch(0.97 0.005 250)",
                color: activeCategory === cat.id ? "oklch(0.15 0.02 85)" : "oklch(0.45 0.02 250)",
                fontFamily: "'Nunito', sans-serif",
                boxShadow: activeCategory === cat.id ? "0 4px 12px oklch(0.82 0.18 85 / 0.3)" : "none",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Package Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center text-xs text-gray-400"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          * Taxes & fees apply. Travel fee may apply. No changes once booked. Availability required.
        </motion.div>
      </div>
    </section>
  );
}
