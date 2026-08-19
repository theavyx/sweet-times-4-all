// Sweet Times 4 All — Party Builder Section
// Step 1: Name bubbles only | Step 2: Duration + price | Step 3: Dropdown extras | Step 4: Total + budget checkbox popup
// Mascot: notebook unicorn placed in the header area

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Phone } from "lucide-react";
import { services, addOns, type Service, type AddOn } from "@/lib/packages";

const MASCOT_NOTEBOOK = "/images/brand/mascot_notebook.webp";

interface SelectedService {
  service: Service;
  durationIndex: number;
}

const budgetQuestions = [
  "Is your event for fewer than 20 children?",
  "Is your event indoors?",
  "Does your event have a non-specific theme?",
  "Are you comfortable with a student artist?",
];

export default function PartyBuilderSection() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [budgetChecked, setBudgetChecked] = useState(false);
  const [budgetAnswers, setBudgetAnswers] = useState<boolean[]>([false, false, false, false]);
  const [showBudgetPopup, setShowBudgetPopup] = useState(false);

  const toggleService = (service: Service) => {
    setSelectedServices((prev) => {
      const exists = prev.find((s) => s.service.id === service.id);
      if (exists) return prev.filter((s) => s.service.id !== service.id);
      return [...prev, { service, durationIndex: 0 }];
    });
  };

  const setDuration = (serviceId: string, idx: number) => {
    setSelectedServices((prev) =>
      prev.map((s) => (s.service.id === serviceId ? { ...s, durationIndex: idx } : s))
    );
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const servicesTotal = selectedServices.reduce((sum, s) => {
    return sum + (s.service.pricing[s.durationIndex]?.price || 0);
  }, 0);

  const addOnsTotal = addOns
    .filter((a) => selectedAddOnIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const total = servicesTotal + addOnsTotal;

  const allBudgetYes = budgetAnswers.every(Boolean);

  const steps = [
    { num: 1, label: "Pick Services" },
    { num: 2, label: "Duration" },
    { num: 3, label: "Add Extras" },
    { num: 4, label: "Your Total" },
  ];

  return (
    <section id="builder" className="py-20" style={{ background: "oklch(0.97 0.005 280)" }}>
      <div className="container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center flex-1"
          >
            <div
              className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
              style={{ background: "oklch(0.72 0.12 210 / 0.12)", color: "oklch(0.45 0.12 210)", fontFamily: "'Nunito', sans-serif" }}
            >
              Interactive Estimator
            </div>
            <h2
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}
            >
              Build Your <span style={{ color: "oklch(0.72 0.12 210)" }}>Perfect Party</span>
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Mix and match services to see your estimated total in real time!
            </p>
          </motion.div>

          {/* Notebook mascot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "backOut" }}
            className="flex-shrink-0 hidden lg:block"
          >
            <img
              src={MASCOT_NOTEBOOK}
              alt="Party Planner Mascot"
              loading="lazy"
              decoding="async"
              style={{
                width: "160px",
                height: "180px",
                objectFit: "contain",
                filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.12))",
              }}
            />
          </motion.div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center mb-10 gap-0">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <button onClick={() => setStep(s.num)} className="flex flex-col items-center gap-1">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                  style={{
                    background: step >= s.num ? "oklch(0.82 0.18 85)" : "oklch(0.91 0.01 250)",
                    color: step >= s.num ? "oklch(0.15 0.02 85)" : "oklch(0.55 0.02 250)",
                    fontFamily: "'Fredoka One', cursive",
                    transform: step === s.num ? "scale(1.15)" : "scale(1)",
                    boxShadow: step === s.num ? "0 4px 12px oklch(0.82 0.18 85 / 0.4)" : "none",
                  }}
                >
                  {step > s.num ? <Check size={16} /> : s.num}
                </div>
                <span
                  className="text-xs font-semibold hidden sm:block"
                  style={{ color: step >= s.num ? "oklch(0.45 0.18 85)" : "oklch(0.55 0.02 250)", fontFamily: "'Nunito', sans-serif" }}
                >
                  {s.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <div
                  className="w-12 sm:w-20 h-1 mx-1 rounded-full transition-all duration-300"
                  style={{ background: step > s.num ? "oklch(0.82 0.18 85)" : "oklch(0.91 0.01 250)" }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Step 1: Name Bubbles */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="bg-white rounded-3xl p-8 shadow-sm"
              >
                <h3 className="text-2xl mb-6 text-center" style={{ fontFamily: "'Fredoka One', cursive" }}>
                  What services do you want? 🎨
                </h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  {services.map((service) => {
                    const isSelected = selectedServices.some((s) => s.service.id === service.id);
                    return (
                      <motion.button
                        key={service.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleService(service)}
                        className="px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200"
                        style={{
                          background: isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.95 0.005 280)",
                          color: isSelected ? "white" : "oklch(0.35 0.02 250)",
                          border: `2px solid ${isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.88 0.01 280)"}`,
                          fontFamily: "'Nunito', sans-serif",
                          boxShadow: isSelected ? "0 4px 12px oklch(0.72 0.12 210 / 0.3)" : "none",
                        }}
                      >
                        {service.emoji} {service.name}
                        {isSelected && <span className="ml-1">✓</span>}
                      </motion.button>
                    );
                  })}
                </div>
                {selectedServices.length > 0 && (
                  <p className="text-center mt-4 text-sm text-gray-500" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    {selectedServices.length} service{selectedServices.length > 1 ? "s" : ""} selected
                  </p>
                )}
                <div className="flex justify-end mt-8">
                  <button
                    onClick={() => setStep(2)}
                    disabled={selectedServices.length === 0}
                    className="px-8 py-3 rounded-full font-bold text-white transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: "oklch(0.72 0.12 210)", fontFamily: "'Fredoka One', cursive" }}
                  >
                    Next: Choose Duration →
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Duration */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="bg-white rounded-3xl p-8 shadow-sm"
              >
                <h3 className="text-2xl mb-6 text-center" style={{ fontFamily: "'Fredoka One', cursive" }}>
                  How long for each service? ⏱️
                </h3>
                <div className="space-y-4">
                  {selectedServices.map((sel) => (
                    <div key={sel.service.id} className="rounded-2xl border border-gray-100 p-5 bg-gray-50">
                      <div className="font-bold mb-3 text-gray-800" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.05rem" }}>
                        {sel.service.emoji} {sel.service.name}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {sel.service.pricing.map((p, idx) => (
                          <button
                            key={idx}
                            onClick={() => setDuration(sel.service.id, idx)}
                            className="px-4 py-2 rounded-full text-sm font-bold transition-all duration-200"
                            style={{
                              background: sel.durationIndex === idx ? "oklch(0.82 0.18 85)" : "white",
                              color: sel.durationIndex === idx ? "oklch(0.15 0.02 85)" : "oklch(0.45 0.02 250)",
                              border: `2px solid ${sel.durationIndex === idx ? "oklch(0.82 0.18 85)" : "oklch(0.88 0.01 280)"}`,
                              fontFamily: "'Nunito', sans-serif",
                            }}
                          >
                            {p.label} — ${p.price}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-8">
                  <button onClick={() => setStep(1)} className="px-6 py-3 rounded-full font-bold border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all" style={{ fontFamily: "'Fredoka One', cursive" }}>
                    ← Go Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-8 py-3 rounded-full font-bold text-white transition-all hover:scale-105"
                    style={{ background: "oklch(0.72 0.12 210)", fontFamily: "'Fredoka One', cursive" }}
                  >
                    Next: Add Extras →
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Extras — 3 category dropdowns */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="bg-white rounded-3xl p-8 shadow-sm"
              >
                <h3 className="text-2xl mb-2 text-center" style={{ fontFamily: "'Fredoka One', cursive" }}>
                  Want to add anything extra? 🎁
                </h3>
                <p className="text-center text-sm text-gray-400 mb-6" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Browse the full catalog by category and pick what you'd like to add.
                </p>

                {/* Category 1: Entertainment */}
                <div className="mb-5">
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 px-1" style={{ fontFamily: "'Nunito', sans-serif" }}>🎤 Entertainment</div>
                  <div className="space-y-2">
                    {addOns.filter((a) => ["karaoke-dj", "game-organizer"].includes(a.id)).map((addOn) => {
                      const isSelected = selectedAddOnIds.includes(addOn.id);
                      return (
                        <button key={addOn.id} onClick={() => toggleAddOn(addOn.id)}
                          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl border-2 transition-all duration-200 text-left"
                          style={{ borderColor: isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.91 0.01 250)", background: isSelected ? "oklch(0.72 0.12 210 / 0.06)" : "white" }}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{addOn.emoji}</span>
                            <div>
                              <div className="font-bold text-gray-800 text-sm" style={{ fontFamily: "'Fredoka One', cursive" }}>{addOn.name}</div>
                              <div className="text-xs text-gray-400" style={{ fontFamily: "'Nunito', sans-serif" }}>{addOn.description}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {addOn.price > 0 && <span className="font-bold text-sm" style={{ color: "oklch(0.60 0.22 340)", fontFamily: "'Fredoka One', cursive" }}>${addOn.price}</span>}
                            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.91 0.01 250)", color: isSelected ? "white" : "oklch(0.55 0.02 250)" }}>
                              {isSelected ? <Check size={12} /> : <ChevronDown size={12} />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category 2: Food & Treats */}
                <div className="mb-5">
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 px-1" style={{ fontFamily: "'Nunito', sans-serif" }}>🍫 Food & Treats</div>
                  <div className="space-y-2">
                    {addOns.filter((a) => ["chocolate-fountain"].includes(a.id)).map((addOn) => {
                      const isSelected = selectedAddOnIds.includes(addOn.id);
                      return (
                        <button key={addOn.id} onClick={() => toggleAddOn(addOn.id)}
                          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl border-2 transition-all duration-200 text-left"
                          style={{ borderColor: isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.91 0.01 250)", background: isSelected ? "oklch(0.72 0.12 210 / 0.06)" : "white" }}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{addOn.emoji}</span>
                            <div>
                              <div className="font-bold text-gray-800 text-sm" style={{ fontFamily: "'Fredoka One', cursive" }}>{addOn.name}</div>
                              <div className="text-xs text-gray-400" style={{ fontFamily: "'Nunito', sans-serif" }}>{addOn.description}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {addOn.price > 0 && <span className="font-bold text-sm" style={{ color: "oklch(0.60 0.22 340)", fontFamily: "'Fredoka One', cursive" }}>${addOn.price}</span>}
                            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.91 0.01 250)", color: isSelected ? "white" : "oklch(0.55 0.02 250)" }}>
                              {isSelected ? <Check size={12} /> : <ChevronDown size={12} />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category 3: Decorations & Extras */}
                <div className="mb-2">
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 px-1" style={{ fontFamily: "'Nunito', sans-serif" }}>🎈 Decorations & Extras</div>
                  <div className="space-y-2">
                    {addOns.filter((a) => ["balloon-favors", "balloon-a-la-cart", "360-photo-booth"].includes(a.id)).map((addOn) => {
                      const isSelected = selectedAddOnIds.includes(addOn.id);
                      return (
                        <button key={addOn.id} onClick={() => toggleAddOn(addOn.id)}
                          className="w-full flex items-center justify-between px-5 py-3 rounded-2xl border-2 transition-all duration-200 text-left"
                          style={{ borderColor: isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.91 0.01 250)", background: isSelected ? "oklch(0.72 0.12 210 / 0.06)" : "white" }}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{addOn.emoji}</span>
                            <div>
                              <div className="font-bold text-gray-800 text-sm" style={{ fontFamily: "'Fredoka One', cursive" }}>{addOn.name}</div>
                              <div className="text-xs text-gray-400" style={{ fontFamily: "'Nunito', sans-serif" }}>{addOn.description}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {addOn.price > 0 && <span className="font-bold text-sm" style={{ color: "oklch(0.60 0.22 340)", fontFamily: "'Fredoka One', cursive" }}>${addOn.price}</span>}
                            {addOn.price === 0 && <span className="font-bold text-xs text-gray-400" style={{ fontFamily: "'Nunito', sans-serif" }}>Ask</span>}
                            <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: isSelected ? "oklch(0.72 0.12 210)" : "oklch(0.91 0.01 250)", color: isSelected ? "white" : "oklch(0.55 0.02 250)" }}>
                              {isSelected ? <Check size={12} /> : <ChevronDown size={12} />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex justify-between mt-8">
                  <button onClick={() => setStep(2)} className="px-6 py-3 rounded-full font-bold border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all" style={{ fontFamily: "'Fredoka One', cursive" }}>
                    ← Go Back
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    className="px-8 py-3 rounded-full font-bold text-white transition-all hover:scale-105"
                    style={{ background: "oklch(0.72 0.12 210)", fontFamily: "'Fredoka One', cursive" }}
                  >
                    See My Total →
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Total + budget checkbox */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-3xl p-8 shadow-sm"
              >
                <h3 className="text-2xl mb-6 text-center" style={{ fontFamily: "'Fredoka One', cursive" }}>
                  Your Party Estimate 🎉
                </h3>
                <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                  {selectedServices.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-bold text-gray-600 mb-3 text-sm uppercase tracking-wide" style={{ fontFamily: "'Nunito', sans-serif" }}>Services</h4>
                      {selectedServices.map((sel) => (
                        <div key={sel.service.id} className="flex justify-between items-center py-2 border-b border-gray-200">
                          <span className="text-sm text-gray-700" style={{ fontFamily: "'Nunito', sans-serif" }}>
                            {sel.service.emoji} {sel.service.name} ({sel.service.pricing[sel.durationIndex].label})
                          </span>
                          <span className="font-bold" style={{ fontFamily: "'Fredoka One', cursive", color: "oklch(0.60 0.22 340)" }}>
                            ${sel.service.pricing[sel.durationIndex].price}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {selectedAddOnIds.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-bold text-gray-600 mb-3 text-sm uppercase tracking-wide" style={{ fontFamily: "'Nunito', sans-serif" }}>Add-Ons</h4>
                      {addOns.filter((a) => selectedAddOnIds.includes(a.id)).map((a) => (
                        <div key={a.id} className="flex justify-between items-center py-2 border-b border-gray-200">
                          <span className="text-sm text-gray-700" style={{ fontFamily: "'Nunito', sans-serif" }}>
                            {a.emoji} {a.name}
                          </span>
                          <span className="font-bold" style={{ fontFamily: "'Fredoka One', cursive", color: "oklch(0.60 0.22 340)" }}>
                            ${a.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-xl font-bold text-gray-800" style={{ fontFamily: "'Fredoka One', cursive" }}>Estimated Total</span>
                    <span className="text-3xl font-bold" style={{ fontFamily: "'Fredoka One', cursive", color: "oklch(0.60 0.22 340)" }}>
                      ${total.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    * Taxes & fees apply. Travel fee may apply. Final price confirmed at booking.
                  </p>
                </div>

                {/* Budget checkbox */}
                <label className="flex items-start gap-3 cursor-pointer mb-6 p-4 rounded-2xl border-2 border-dashed border-gray-200 hover:border-yellow-300 transition-colors">
                  <input
                    type="checkbox"
                    checked={budgetChecked}
                    onChange={(e) => {
                      setBudgetChecked(e.target.checked);
                      if (e.target.checked) setShowBudgetPopup(true);
                    }}
                    className="mt-0.5 w-5 h-5 rounded accent-yellow-400"
                  />
                  <span className="text-sm text-gray-600" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    This estimate doesn't fit my budget — help me find options
                  </span>
                </label>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => { setStep(1); setSelectedServices([]); setSelectedAddOnIds([]); setBudgetChecked(false); }}
                    className="flex-1 py-3 rounded-full font-bold border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
                    style={{ fontFamily: "'Fredoka One', cursive" }}
                  >
                    ← Go Back
                  </button>
                  <a
                    href="tel:+19724394895"
                    className="flex-1 py-3 rounded-full font-bold text-white text-center flex items-center justify-center gap-2 transition-all hover:scale-105"
                    style={{ background: "oklch(0.72 0.22 340)", fontFamily: "'Fredoka One', cursive" }}
                  >
                    <Phone size={16} />
                    Book This Party!
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Budget Popup */}
      <AnimatePresence>
        {showBudgetPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-4xl mb-3 text-center">🎉</div>
              <h3 className="text-center font-bold mb-3 text-gray-800" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.3rem" }}>
                We Try to Fit Every Budget!
              </h3>
              <p className="text-sm text-gray-500 mb-5 text-center" style={{ fontFamily: "'Nunito', sans-serif" }}>
                At Sweetimes4all, we try to fit every budget. If you answer YES to the following questions, we may have an option for you.
              </p>
              <div className="space-y-3 mb-6">
                {budgetQuestions.map((q, i) => (
                  <label key={i} className="flex items-start gap-3 cursor-pointer p-3 rounded-xl border border-gray-100 hover:bg-yellow-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={budgetAnswers[i]}
                      onChange={(e) => {
                        const updated = [...budgetAnswers];
                        updated[i] = e.target.checked;
                        setBudgetAnswers(updated);
                      }}
                      className="mt-0.5 w-5 h-5 accent-yellow-400"
                    />
                    <span className="text-sm text-gray-700" style={{ fontFamily: "'Nunito', sans-serif" }}>{q}</span>
                  </label>
                ))}
              </div>

              {allBudgetYes ? (
                <div className="text-center">
                  <p className="font-bold text-green-600 mb-3" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    Great news! We may have an option for you.
                  </p>
                  <a
                    href="tel:+19724394895"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white transition-all hover:scale-105"
                    style={{ background: "oklch(0.72 0.22 340)", fontFamily: "'Fredoka One', cursive", fontSize: "1.05rem" }}
                  >
                    <Phone size={18} />
                    Call Us! (972) 439-4895
                  </a>
                </div>
              ) : (
                <p className="text-center text-sm text-gray-400" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Answer all questions above to see if you qualify for a budget option.
                </p>
              )}

              <button
                onClick={() => setShowBudgetPopup(false)}
                className="w-full mt-4 py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
