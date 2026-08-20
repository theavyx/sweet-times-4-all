// Sweet Times 4 All — Services Section
// Compact color-tile grid, no images on tiles, hover zoom, click opens full popup flyer with pricing & photos

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import { images, clientGallery } from "@/lib/images";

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
    color: "oklch(0.59 0.22 340)",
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
    color: "oklch(0.58 0.20 310)",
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
    popupImages: clientGallery.balloonTwisting.slice(0, 3),
    pricing: ["1 hr — $150", "2 hrs — $250", "3 hrs — $350", "4 hrs — $450"],
    details: ["Custom balloon sculptures", "Wearable balloon art", "Hats, swords, animals & more", "Great for all ages"],
  },
  {
    id: "cotton-candy-art",
    name: "Cotton Candy Art",
    tagline: "Edible art that wows the crowd",
    color: "oklch(0.58 0.18 350)",
    textColor: "white",
    emoji: "🍭",
    popupImages: clientGallery.cottonCandyArt,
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
    popupImages: [images.gallery.facePainting3, images.gallery.facePainting6],
    pricing: ["1 hr — $175", "2 hrs — $300", "3 hrs — $400"],
    details: ["Temporary airbrush tattoos", "Custom designs", "Safe non-toxic inks", "Lasts 3–5 days"],
  },
  {
    id: "caricatures",
    name: "Caricatures",
    tagline: "Hand-drawn portraits guests take home",
    color: "oklch(0.52 0.18 220)",
    textColor: "white",
    emoji: "✏️",
    popupImages: [clientGallery.caricatures],
    pricing: ["$175/hr", "2 hour minimum"],
    details: ["Live hand-drawn caricatures", "A keepsake for every guest", "Great for all ages", "2 hour minimum booking"],
  },
  {
    id: "glitter-tattoos",
    name: "Glitter Tattoos",
    tagline: "Sparkling temporary tattoo art",
    color: "oklch(0.58 0.20 330)",
    textColor: "white",
    emoji: "💎",
    popupImages: [images.gallery.glitterBar1, images.gallery.glitterBar2],
    pricing: ["1 hr — $165", "More than 1 hr — $150/hr"],
    details: ["Cosmetic-grade glitter", "Temporary and skin-safe", "Wide design selection", "Popular with kids & teens"],
  },
  {
    id: "balloon-favors",
    name: "Balloon Favors",
    tagline: "Take-home balloon keepsakes",
    color: "oklch(0.53 0.16 170)",
    textColor: "white",
    emoji: "🎀",
    popupImages: clientGallery.balloonTwisting.slice(2, 4),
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
              Hands-On Fun
            </div>
            <h2
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}
            >
              Party <span style={{ color: "oklch(0.72 0.22 340)" }}>Art &amp; Activities</span>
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
                className="group rounded-2xl overflow-hidden text-left transition-all duration-300 cursor-pointer flex flex-col"
                style={{ background: s.color }}
                whileHover={{ scale: 1.04, boxShadow: `0 12px 32px ${s.color}60` }}
                whileTap={{ scale: 0.97 }}
                aria-label={`${s.name} — view pricing and book by phone`}
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4 / 3", background: s.color }}>
                  {s.popupImages.length > 0 ? (
                    <img
                      src={s.popupImages[0]}
                      alt={s.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full transition-transform duration-500 group-hover:scale-110"
                      style={{ objectFit: "cover", objectPosition: "center top" }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" style={{ fontSize: "3rem" }}>
                      {s.emoji}
                    </div>
                  )}
                  <div
                    className="absolute top-2 left-2 w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.92)", fontSize: "1.15rem", boxShadow: "0 2px 8px rgba(0,0,0,0.18)" }}
                    aria-hidden="true"
                  >
                    {s.emoji}
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3
                    className="font-bold mb-1 leading-tight"
                    style={{ fontFamily: "'Fredoka One', cursive", color: s.textColor, fontSize: "1rem" }}
                  >
                    {s.name}
                  </h3>
                  <p
                    className="text-xs leading-snug opacity-95 mb-3"
                    style={{ color: s.textColor, fontFamily: "'Nunito', sans-serif" }}
                  >
                    {s.tagline}
                  </p>
                  <span
                    className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: s.textColor, fontFamily: "'Nunito', sans-serif" }}
                  >
                    <Phone size={12} /> Tap to book
                  </span>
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
