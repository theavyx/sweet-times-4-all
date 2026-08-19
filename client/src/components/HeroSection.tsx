// Sweet Times 4 All — Hero Section
// Design: Bright rainbow gradient, mascot greeting, 2 yellow CTA buttons, phone number visible
// NO service bubbles, NO dark overlay, NO floating emojis

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, X, ChevronDown } from "lucide-react";

const LOGO_URL = "/images/brand/logo_original.webp";
const HERO_BG = "/images/brand/hero_bg_landscape.webp";
const MASCOT_WAVING = "/images/brand/mascot_waving.webp";

interface BookingFormProps {
  type: "personal" | "corporate";
  onClose: () => void;
}

function BookingForm({ type, onClose }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const isCorp = type === "corporate";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.28 }}
        className="bg-white rounded-3xl overflow-hidden max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="p-6 flex items-start justify-between"
          style={{
            background: isCorp
              ? "linear-gradient(135deg, oklch(0.25 0.06 250), oklch(0.35 0.10 260))"
              : "linear-gradient(135deg, oklch(0.72 0.22 340), oklch(0.65 0.20 350))",
          }}
        >
          <div>
            <div className="text-3xl mb-1">{isCorp ? "🏢" : "🎉"}</div>
            <h2 className="text-white font-bold" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.5rem" }}>
              {isCorp ? "Corporate Event Booking" : "Book Your Party"}
            </h2>
            <p className="text-white/80 text-sm mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
              {isCorp
                ? "Let's create an unforgettable corporate experience"
                : "Tell us about your celebration and we'll make it magical!"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/20 hover:bg-white/40 transition-colors text-white flex-shrink-0 mt-1"
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="text-5xl mb-4">🎊</div>
            <h3 className="font-bold text-gray-800 mb-2" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.4rem" }}>
              We Got Your Request!
            </h3>
            <p className="text-gray-500 mb-6" style={{ fontFamily: "'Nunito', sans-serif" }}>
              We'll reach out within 24 hours to confirm your booking. Can't wait to make your event amazing!
            </p>
            <a
              href="tel:+19724394895"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{ background: "oklch(0.72 0.22 340)", fontFamily: "'Fredoka One', cursive" }}
            >
              <Phone size={16} />
              Call (972) 439-4895
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  First Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Jane"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Last Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Doe"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Phone Number *
              </label>
              <input
                required
                type="tel"
                placeholder="(972) 000-0000"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Email Address *
              </label>
              <input
                required
                type="email"
                placeholder="jane@email.com"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              />
            </div>

            {isCorp && (
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Company Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Acme Corp"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 outline-none text-sm transition-colors"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Event Date *
                </label>
                <input
                  required
                  type="date"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Event Time
                </label>
                <input
                  type="time"
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                {isCorp ? "Type of Corporate Event" : "Type of Event"}
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors bg-white"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {isCorp ? (
                  <>
                    <option value="">Select event type</option>
                    <option>Company Party / Holiday Event</option>
                    <option>Grand Opening</option>
                    <option>Community Outreach</option>
                    <option>Employee Appreciation</option>
                    <option>School / District Event</option>
                    <option>Other Corporate Event</option>
                  </>
                ) : (
                  <>
                    <option value="">Select event type</option>
                    <option>Birthday Party</option>
                    <option>Graduation Party</option>
                    <option>Quinceañera</option>
                    <option>Baby Shower</option>
                    <option>Holiday Party</option>
                    <option>Other</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Estimated Guest Count
              </label>
              <select
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors bg-white"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                <option value="">Select range</option>
                <option>Under 20</option>
                <option>20–50</option>
                <option>50–100</option>
                <option>100–250</option>
                <option>250+</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Services Interested In
              </label>
              <div className="flex flex-wrap gap-2">
                {["Face Painting", "Balloons", "Glitter Bar", "Cotton Candy", "Photo Booth", "Characters", "Catering", "DJ/Karaoke", "Airbrush", "Other"].map((s) => (
                  <label key={s} className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" className="accent-pink-500 w-4 h-4" />
                    <span className="text-xs text-gray-600" style={{ fontFamily: "'Nunito', sans-serif" }}>{s}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Additional Notes
              </label>
              <textarea
                rows={3}
                placeholder="Tell us anything special about your event, theme, or requests..."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 outline-none text-sm transition-colors resize-none"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105"
              style={{
                background: isCorp
                  ? "linear-gradient(135deg, oklch(0.25 0.06 250), oklch(0.40 0.12 260))"
                  : "#ffd93d",
                color: isCorp ? "white" : "#1a1a2e",
                fontFamily: "'Fredoka One', cursive",
                boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
              }}
            >
              {isCorp ? "🏢 Submit Corporate Inquiry" : "🎉 Submit Party Request"}
            </button>

            <p className="text-center text-xs text-gray-400" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Or call us directly: <a href="tel:+19724394895" className="font-bold text-pink-500">(972) 439-4895</a>
            </p>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  const [showForm, setShowForm] = useState<"personal" | "corporate" | null>(null);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Very light overlay — just enough for text readability, keeps it bright */}
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.12)" }} />

        {/* Soft radial highlight */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 40%, rgba(255,255,255,0.22) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-24">
          {/* Two-column layout: text left, mascot right */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
            {/* Left: Text content */}
            <div className="flex-1 text-center lg:text-left max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-white mb-1 font-bold"
                style={{
                  fontFamily: "'Fredoka One', cursive",
                  fontSize: "clamp(1.1rem, 3vw, 1.6rem)",
                  textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                }}
              >
                Welcome to Your
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                style={{
                  fontFamily: "'Fredoka One', cursive",
                  fontSize: "clamp(2.4rem, 8vw, 5.2rem)",
                  color: "#fff",
                  textShadow: "0 2px 6px rgba(0,0,0,0.7), 0 1px 0 rgba(0,0,0,0.5)",
                  lineHeight: 1.05,
                  marginBottom: "0.75rem",
                }}
              >
                One Stop{" "}
                <span style={{ color: "#ffd93d", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
                  Party Shop!
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.38 }}
                className="text-white mb-8 max-w-md"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "clamp(0.95rem, 2.2vw, 1.15rem)",
                  fontWeight: 600,
                  textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                  lineHeight: 1.6,
                }}
              >
                Entertainment, catering, characters &amp; more — all from one trusted team in{" "}
                <strong>North Dallas</strong>.
              </motion.p>

              {/* Two yellow CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.52 }}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-6"
              >
                <button
                  onClick={() => setShowForm("personal")}
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    background: "#ffd93d",
                    color: "#1a1a2e",
                    fontFamily: "'Fredoka One', cursive",
                    boxShadow: "0 6px 24px rgba(0,0,0,0.3)",
                  }}
                >
                  🎉 Book Your Party
                </button>
                <button
                  onClick={() => setShowForm("corporate")}
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    background: "#ffd93d",
                    color: "#1a1a2e",
                    fontFamily: "'Fredoka One', cursive",
                    boxShadow: "0 6px 24px rgba(0,0,0,0.3)",
                  }}
                >
                  🏢 Book Corporate Event
                </button>
              </motion.div>

              {/* Phone number button */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.65 }}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <a
                  href="tel:+19724394895"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-bold text-base transition-all duration-200 hover:scale-105"
                  style={{
                    background: "rgba(255,255,255,0.22)",
                    backdropFilter: "blur(8px)",
                    border: "2px solid rgba(255,255,255,0.6)",
                    color: "white",
                    fontFamily: "'Fredoka One', cursive",
                    textDecoration: "none",
                    textShadow: "0 1px 3px rgba(0,0,0,0.5)",
                  }}
                >
                  <Phone size={16} />
                  (972) 439-4895
                </a>
                <button
                  onClick={() => scrollTo("#packages")}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-bold text-base transition-all duration-200 hover:scale-105"
                  style={{
                    background: "rgba(255,255,255,0.22)",
                    backdropFilter: "blur(8px)",
                    border: "2px solid rgba(255,255,255,0.6)",
                    color: "white",
                    fontFamily: "'Fredoka One', cursive",
                    textShadow: "0 1px 3px rgba(0,0,0,0.5)",
                  }}
                >
                  🎁 View Packages
                </button>
              </motion.div>
            </div>

            {/* Right: Mascot logo saying "Welcome!" */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "backOut" }}
              className="flex-shrink-0 relative"
            >
              {/* Speech bubble — positioned near the mascot's face (top-right of image, ~20% from top) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9, ease: "backOut" }}
                className="absolute z-10"
                style={{
                  top: "12%",
                  right: "-18px",
                }}
              >
                {/* Bubble body */}
                <div
                  style={{
                    background: "white",
                    borderRadius: "18px",
                    padding: "10px 18px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.22)",
                    border: "2.5px solid #ffd93d",
                    position: "relative",
                  }}
                >
                  <span
                    className="font-bold text-gray-800 whitespace-nowrap"
                    style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1rem" }}
                  >
                    Hi there! 👋
                  </span>
                  {/* Tail pointing down-left toward the mascot's mouth */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-14px",
                      left: "22px",
                      width: 0,
                      height: 0,
                      borderLeft: "8px solid transparent",
                      borderRight: "8px solid transparent",
                      borderTop: "14px solid white",
                      filter: "drop-shadow(0 3px 2px rgba(0,0,0,0.12))",
                    }}
                  />
                  {/* Tail border layer */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-17px",
                      left: "20px",
                      width: 0,
                      height: 0,
                      borderLeft: "10px solid transparent",
                      borderRight: "10px solid transparent",
                      borderTop: "17px solid #ffd93d",
                      zIndex: -1,
                    }}
                  />
                </div>
              </motion.div>

              <img
                src={MASCOT_WAVING}
                alt="Sweet Times 4 All Mascot"
                className="drop-shadow-2xl"
                style={{
                  width: "clamp(220px, 32vw, 380px)",
                  height: "clamp(260px, 38vw, 460px)",
                  objectFit: "contain",
                }}
              />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors z-10"
          onClick={() => scrollTo("#mission")}
          aria-label="Scroll down"
        >
          <span className="text-xs font-semibold" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Scroll to explore
          </span>
          <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <ChevronDown size={24} />
          </motion.div>
        </motion.button>

        {/* Diagonal bottom edge */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "white", clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }}
        />
      </section>

      {/* Booking Form Modal */}
      <AnimatePresence>
        {showForm && (
          <BookingForm type={showForm} onClose={() => setShowForm(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
