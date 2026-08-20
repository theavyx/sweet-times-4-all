// Sweet Times 4 All — Footer Section
// Includes: Reviews section (Google + Thumbtack), Final CTA, Footer
// Reviews are ready to be replaced with real content when provided

import { motion } from "framer-motion";
import { Phone, Mail, Instagram, MapPin, Star, ExternalLink } from "lucide-react";

// ─── REVIEWS ───────────────────────────────────────────────────────────────


export default function FooterSection() {
  return (
    <>
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.72 0.22 340), oklch(0.60 0.24 340))" }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-30" style={{ background: "radial-gradient(ellipse, oklch(0.95 0.10 85 / 0.4), transparent 70%)" }} />
        </div>

        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-white mb-4"
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(2rem, 5vw, 3.5rem)", textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
            >
              Ready to Plan Your Party?
            </h2>
            <p className="text-white/85 mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.1rem" }}>
              One call. One team. One unforgettable celebration. Let's make magic together in North Dallas!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+19724394895"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105"
                style={{ background: "#ffd93d", color: "#1a1a2e", fontFamily: "'Fredoka One', cursive", boxShadow: "0 6px 24px rgba(0,0,0,0.25)" }}
              >
                <Phone size={20} />
                Call Now: (972) 439-4895
              </a>
              <a
                href="sms:+19724394895"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 border-2 border-white/60 text-white"
                style={{ fontFamily: "'Fredoka One', cursive", background: "rgba(255,255,255,0.15)" }}
              >
                💬 Text Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Footer ───────────────────────────────────────────────────────── */}
      <footer className="py-12" style={{ background: "oklch(0.12 0.02 250)" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-white font-bold mb-3" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.3rem" }}>
                Sweet Times 4 All
              </h3>
              <p className="text-white/50 text-sm mb-4" style={{ fontFamily: "'Nunito', sans-serif", lineHeight: 1.7 }}>
                North Dallas' premier one-stop party entertainment company. Face painting, balloons, catering, characters & more.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/sweetimes4all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}
                  aria-label="Instagram"
                >
                  <Instagram size={16} className="text-white" />
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wide" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Contact Us
              </h4>
              <div className="space-y-2.5">
                <a href="tel:+19724394895" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  <Phone size={14} /> (972) 439-4895
                </a>
                <a href="mailto:bookmyparty@sweettimes4all.com" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  <Mail size={14} /> bookmyparty@sweettimes4all.com
                </a>
                <div className="flex items-center gap-2 text-white/60 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  <MapPin size={14} /> North Dallas & Surrounding Areas
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wide" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Our Services
              </h4>
              <ul className="space-y-1.5 text-white/50 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
                {["Face Painting", "Balloon Twisting", "Glitter Bar", "Airbrush", "Cotton Candy Art", "Photo Booths", "Character Visits", "Catering & Concessions", "DJ & Karaoke"].map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Cancellation policy */}
          <div className="border-t border-white/10 pt-6 mb-4">
            <p className="text-white/30 text-xs leading-relaxed" style={{ fontFamily: "'Nunito', sans-serif" }}>
              <strong className="text-white/50">Cancellation Policy:</strong> Deposits are non-refundable. Cancellations made less than 72 hours before the event may be subject to a cancellation fee. Rescheduling is available with at least 72 hours notice, subject to availability. Travel fees may apply for events outside the North Dallas area.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-white/30 text-xs" style={{ fontFamily: "'Nunito', sans-serif" }}>
              © 2026 Sweet Times 4 All. All rights reserved.
            </p>
            <p className="text-white/20 text-xs" style={{ fontFamily: "'Nunito', sans-serif" }}>
              North Dallas, TX · (972) 439-4895 · bookmyparty@sweettimes4all.com
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
