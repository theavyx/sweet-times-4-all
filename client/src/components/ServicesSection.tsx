// Sweet Times 4 All — Services Section
// Compact color-tile grid, no images on tiles, hover zoom, click opens full popup flyer with pricing & photos

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import { images } from "@/lib/images";

interface ServiceItem {
  id: string;
  name: string;
  tagline: string;
  color: string;
  textColor: string;
  emoji: string;
  popupImages: string[];
  pricing: string[];
  details: string[];
}

const serviceList: ServiceItem[] = [
  {
    id: "face-painting",
    name: "Face Painting",
    tagline: "Professional designs for all ages",
    color: "oklch(0.72 0.22 340)",
    textColor: "white",
    emoji: "🎨",
    popupImages: [images.gallery.facePainting1, images.gallery.facePainting2, images.gallery.facePainting3],
    pricing: ["1 hr — $150", "2 hrs — $250", "3 hrs — $350", "4 hrs — $450"],
    details: ["Professional-grade face paints", "Safe for all skin types", "Designs for kids & adults", "Waterproof option available"],
  },
  {
    id: "waterproof-face-painting",
    name: "Waterproof Face Painting",
    tagline: "Long-lasting designs that won't smudge",
    color: "oklch(0.50 0.20 200)",
    textColor: "white",
    emoji: "💧",
    popupImages: [images.gallery.facePainting4, images.gallery.facePainting5, images.gallery.facePainting6],
    pricing: ["1 hr — $175", "2 hrs — $300", "3 hrs — $400", "4 hrs — $500"],
    details: ["Water-resistant formula", "Perfect for outdoor events", "Pool parties & summer events", "Lasts all day"],
  },
  {
    id: "glitter-bar",
    name: "Glitter Bar",
    tagline: "Sparkle & shine for everyone",
    color: "oklch(0.62 0.20 310)",
    textColor: "white",
    emoji: "✨",
    popupImages: [images.gallery.glitterBar1, images.gallery.glitterBar2, images.misc.glitterService2],
    pricing: ["1 hr — $150", "2 hrs — $250", "3 hrs — $350"],
    details: ["Cosmetic-grade glitter", "Face & body glitter art", "Custom designs", "All ages welcome"],
  },
  {
    id: "balloon-twisting",
    name: "Balloon Twisting",
    tagline: "Sculptures & wearables kids love",
    color: "oklch(0.55 0.20 140)",
    textColor: "white",
    emoji: "🎈",
    // Unsplash: colorful balloon animals at a party
    popupImages: [
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    ],
    pricing: ["1 hr — $150", "2 hrs — $250", "3 hrs — $350", "4 hrs — $450"],
    details: ["Custom balloon sculptures", "Wearable balloon art", "Hats, swords, animals & more", "Great for all ages"],
  },
  {
    id: "cotton-candy-art",
    name: "Cotton Candy Art",
    tagline: "Edible art that wows the crowd",
    color: "oklch(0.68 0.18 350)",
    textColor: "white",
    emoji: "🍭",
    popupImages: [images.misc.cottonCandyService, images.gallery.foodSnacks1],
    pricing: ["1 hr — $200", "2 hrs — $350", "3 hrs — $475"],
    details: ["Artistic cotton candy designs", "Unicorns, flowers & more", "Fresh spun on-site", "Crowd favorite!"],
  },
  {
    id: "airbrush",
    name: "Airbrush Art",
    tagline: "Custom airbrush tattoos & designs",
    color: "oklch(0.50 0.18 260)",
    textColor: "white",
    emoji: "🖌️",
    popupImages: [images.misc.airbrushService, images.misc.glitterService3],
    pricing: ["1 hr — $175", "2 hrs — $300", "3 hrs — $400"],
    details: ["Temporary airbrush tattoos", "Custom designs", "Safe non-toxic inks", "Lasts 3–5 days"],
  },
  {
    id: "photo-booth",
    name: "360 Photo Booth",
    tagline: "Viral-worthy 360° video moments",
    color: "oklch(0.50 0.16 30)",
    textColor: "white",
    emoji: "📸",
    popupImages: [images.misc.photoBoothService, images.misc.photoBoothService2, images.misc.photoBoothService3],
    pricing: ["2 hrs — $400", "3 hrs — $550", "4 hrs — $700"],
    details: ["360° slow-motion video", "Instant sharing", "Custom overlays available", "Attendant included"],
  },
  {
    id: "balloon-favors",
    name: "Balloon Favors",
    tagline: "Take-home balloon keepsakes",
    color: "oklch(0.55 0.16 170)",
    textColor: "white",
    emoji: "🎀",
    // Unsplash: colorful party balloons
    popupImages: [
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80",
    ],
    pricing: ["Per balloon — varies", "Bulk pricing available", "Custom designs on request"],
    details: ["Pre-made balloon favors", "Custom colors & themes", "Great party takeaways", "Minimum order applies"],
  },
];

export default function ServicesSection() {
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  return (
    <>
      <section id="services" className="py-20 bg-white">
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
              style={{ background: "oklch(0.72 0.22 340 / 0.1)", color: "oklch(0.60 0.22 340)", fontFamily: "'Nunito', sans-serif" }}
            >
              What We Offer
            </div>
            <h2
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}
            >
              Our <span style={{ color: "oklch(0.72 0.22 340)" }}>Services</span>
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Tap any service to see full pricing, details, and photos.
            </p>
          </motion.div>

          {/* Compact color tile grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {serviceList.map((s, i) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.05, 0.2), duration: 0.35 }}
                onClick={() => setSelected(s)}
                className="group rounded-2xl p-5 text-left transition-all duration-300 cursor-pointer"
                style={{ background: s.color }}
                whileHover={{ scale: 1.05, boxShadow: `0 12px 32px ${s.color}60` }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="text-3xl mb-3">{s.emoji}</div>
                <h3
                  className="font-bold mb-1 leading-tight"
                  style={{ fontFamily: "'Fredoka One', cursive", color: s.textColor, fontSize: "1rem" }}
                >
                  {s.name}
                </h3>
                <p
                  className="text-xs leading-snug opacity-80"
                  style={{ color: s.textColor, fontFamily: "'Nunito', sans-serif" }}
                >
                  {s.tagline}
                </p>
                <div
                  className="mt-3 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: s.textColor, fontFamily: "'Nunito', sans-serif" }}
                >
                  Tap for details →
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Popup Flyer Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl overflow-hidden max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-6 flex items-start justify-between" style={{ background: selected.color }}>
                <div>
                  <div className="text-4xl mb-2">{selected.emoji}</div>
                  <h2 className="text-white font-bold" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.6rem" }}>
                    {selected.name}
                  </h2>
                  <p className="text-white/80 text-sm mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    {selected.tagline}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white/20 hover:bg-white/40 transition-colors text-white flex-shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Photos */}
              {selected.popupImages.filter(Boolean).length > 0 && (
                <div className="grid grid-cols-2 gap-0.5">
                  {selected.popupImages.filter(Boolean).slice(0, 2).map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={selected.name}
                      className="w-full h-44 object-cover"
                      loading="lazy"
                    />
                  ))}
                </div>
              )}

              {/* Pricing */}
              <div className="p-6">
                <h3 className="font-bold mb-3 text-gray-800" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.1rem" }}>
                  Pricing
                </h3>
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {selected.pricing.map((p, i) => (
                    <div
                      key={i}
                      className="rounded-xl px-4 py-2.5 text-sm font-bold text-center"
                      style={{ background: `${selected.color}18`, color: selected.color, fontFamily: "'Nunito', sans-serif" }}
                    >
                      {p}
                    </div>
                  ))}
                </div>

                {/* Details */}
                <h3 className="font-bold mb-3 text-gray-800" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.1rem" }}>
                  What's Included
                </h3>
                <ul className="space-y-2 mb-6">
                  {selected.details.map((d, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600" style={{ fontFamily: "'Nunito', sans-serif" }}>
                      <span style={{ color: selected.color, fontWeight: 700 }}>✓</span>
                      {d}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="tel:+19724394895"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white transition-all hover:scale-105"
                  style={{ background: selected.color, fontFamily: "'Fredoka One', cursive", fontSize: "1.05rem" }}
                >
                  <Phone size={18} />
                  Book {selected.name} — (972) 439-4895
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
