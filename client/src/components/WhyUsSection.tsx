// Sweet Times 4 All — Why We Are Different + CTA
// 3 feature boxes with Tent/Cake/Palette icons + "I Don't Need to Look Anywhere Else" CTA

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const TentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M3 21L12 3l9 18H3z" />
    <path d="M9 21v-6a3 3 0 016 0v6" />
  </svg>
);

const CakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M20 21v-8a2 2 0 00-2-2H6a2 2 0 00-2 2v8" />
    <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2 1 2 1" />
    <path d="M2 21h20" />
    <path d="M7 8v2M12 8v2M17 8v2" />
    <path d="M7 4s0-2 2-2 2 2 2 2M12 4s0-2 2-2 2 2 2 2" />
  </svg>
);

const PaletteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </svg>
);

const features = [
  {
    icon: <TentIcon />,
    color: "oklch(0.60 0.22 340)",
    bg: "oklch(0.72 0.22 340 / 0.08)",
    title: "One Vendor, Zero Stress",
    points: [
      "Full Party Setup & Entertainment",
      "No juggling multiple vendors",
      "One call handles everything",
    ],
  },
  {
    icon: <CakeIcon />,
    color: "oklch(0.50 0.18 85)",
    bg: "oklch(0.82 0.18 85 / 0.10)",
    title: "Perfect for Any Occasion",
    points: [
      "Birthdays, graduations & holidays",
      "Corporate & community events",
      "Custom packages for every theme",
    ],
  },
  {
    icon: <PaletteIcon />,
    color: "oklch(0.45 0.18 210)",
    bg: "oklch(0.72 0.12 210 / 0.08)",
    title: "Professional Artists & Options",
    points: [
      "Certified, experienced artists",
      "Premium equipment & supplies",
      "Options for every budget",
    ],
  },
];

export default function WhyUsSection() {
  return (
    <>
      {/* Why We Are Different */}
      <section id="why-us" className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div
              className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
              style={{ background: "oklch(0.72 0.12 210 / 0.1)", color: "oklch(0.45 0.18 210)", fontFamily: "'Nunito', sans-serif" }}
            >
              Why Sweet Times 4 All
            </div>
            <h2
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}
            >
              Why We Are <span style={{ color: "oklch(0.60 0.22 340)" }}>Different</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.1, 0.2), duration: 0.4 }}
                className="rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ background: f.bg }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "white", color: f.color, boxShadow: `0 4px 16px ${f.color}40` }}
                >
                  {f.icon}
                </div>
                <h3 className="font-bold mb-3 text-gray-800" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.2rem" }}>
                  {f.title}
                </h3>
                <ul className="space-y-2">
                  {f.points.map((p, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600" style={{ fontFamily: "'Nunito', sans-serif" }}>
                      <span style={{ color: f.color, marginTop: "2px", fontWeight: 700 }}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* "I Don't Need to Look Anywhere Else" CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.18 0.04 250) 0%, oklch(0.22 0.06 270) 100%)" }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: "linear-gradient(90deg, oklch(0.72 0.22 340), oklch(0.82 0.18 85), oklch(0.72 0.12 210), oklch(0.72 0.22 340))" }}
        />
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white/50 mb-3 uppercase tracking-widest text-xs font-bold" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Everything you need, in one place
            </p>
            <h2
              className="text-white mb-5"
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(2rem, 5.5vw, 3.5rem)", textShadow: "0 1px 3px rgba(0,0,0,0.7)" }}
            >
              I Don't Need to Look{" "}
              <span style={{ color: "oklch(0.82 0.18 85)" }}>Anywhere Else</span>
            </h2>
            <p className="text-white/70 mb-8 max-w-lg mx-auto" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.05rem" }}>
              Sweet Times 4 All is your complete party solution — entertainment, catering, characters, and more. One team. One booking. One unforgettable event.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.querySelector("#builder")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105"
                style={{ background: "oklch(0.82 0.18 85)", color: "oklch(0.15 0.02 85)", fontFamily: "'Fredoka One', cursive", boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}
              >
                🎉 Book Your One Stop Party Experience
              </button>
              <a
                href="tel:+19724394895"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 border-2 border-white/30 text-white"
                style={{ fontFamily: "'Fredoka One', cursive" }}
              >
                <Phone size={18} />
                Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
