// Sweet Times 4 All — Sticky Book Now Button
// Mobile-first sticky CTA at bottom right

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";

export default function StickyBookNow() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <a
            href="tel:+19724394895"
            className="flex items-center gap-2 px-5 py-3 rounded-full font-bold text-white shadow-2xl transition-all duration-200 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.22 340), oklch(0.60 0.24 340))",
              fontFamily: "'Fredoka One', cursive",
              fontSize: "1rem",
              boxShadow: "0 8px 24px oklch(0.72 0.22 340 / 0.5)",
            }}
          >
            <Phone size={16} />
            Book Now
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
