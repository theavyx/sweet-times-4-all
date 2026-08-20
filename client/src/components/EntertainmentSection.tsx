// Sweet Times 4 All — Entertainment Section
// Premium show/performance offerings. Same tile + modal pattern as ServicesSection
// so the visual language of the site is unchanged.
// Pricing sourced from client-supplied "Services & Pricing List" flyers (2026).

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import { images, clientGallery } from "@/lib/images";

interface EntertainmentItem {
  id: string;
  name: string;
  tagline: string;
  color: string;
  emoji: string;
  popupImages: string[];
  pricing: string[];
  details: string[];
}

const entertainmentList: EntertainmentItem[] = [
  {
    id: "dj",
    name: "DJ",
    tagline: "Music and MC to keep the party moving",
    color: "oklch(0.48 0.20 285)",
    emoji: "🎧",
    popupImages: clientGallery.djKaraoke,
    pricing: ["2 hrs — $370", "3 hrs — $525"],
    details: ["Professional DJ setup", "Music for all ages", "Great for birthdays & school events"],
  },
  {
    id: "karaoke",
    name: "Karaoke",
    tagline: "Sing-along fun for the whole crowd",
    color: "oklch(0.55 0.20 20)",
    emoji: "🎤",
    popupImages: clientGallery.djKaraoke,
    pricing: ["2 hrs — $350"],
    details: ["Karaoke system provided", "Song selection for kids & adults", "Pairs well with DJ"],
  },
  {
    id: "magic-show",
    name: "Magic Show",
    tagline: "A live magic performance for your guests",
    color: "oklch(0.45 0.18 300)",
    emoji: "🎩",
    popupImages: [], // NO MAGIC SHOW PHOTO SUPPLIED — request from client
    pricing: ["40 min — $385"],
    details: ["Live performance", "Interactive with the audience", "Great centrepiece for a party"],
  },
  {
    id: "clown-show",
    name: "Clown Show",
    tagline: "Classic clowning, comedy and party fun",
    color: "oklch(0.56 0.20 30)",
    emoji: "🤡",
    popupImages: [clientGallery.clownShow],
    pricing: ["1 hr — $375"],
    details: ["Live clown performance", "Comedy and audience interaction", "Family friendly"],
  },
  {
    id: "reptile-adventure",
    name: "Reptile Adventure",
    tagline: "Meet big and small reptiles up close",
    color: "oklch(0.55 0.18 145)",
    emoji: "🦎",
    popupImages: [clientGallery.reptileAdventure],
    pricing: ["1.5 hrs — $455", "2.5 hrs — $650"],
    details: ["Big and small reptiles", "Bunnies & guinea pigs", "Hands-on animal experience"],
  },
  {
    id: "game-hosting",
    name: "Game & Event Hosting",
    tagline: "A host to run the games and keep kids busy",
    color: "oklch(0.52 0.19 200)",
    emoji: "🎯",
    popupImages: [images.misc.gamesEvents],
    pricing: ["Up to 20 kids — $185/hr", "Up to 40 kids — $235/hr"],
    details: ["Hosted group games", "Keeps guests engaged", "Scales with your headcount"],
  },
  {
    id: "photo-booth",
    name: "360 Photo Booth",
    tagline: "Viral-worthy 360° video moments",
    color: "oklch(0.50 0.16 30)",
    emoji: "📸",
    popupImages: [images.misc.photoBooth360, images.misc.photoBoothAir],
    pricing: ["2 hrs — $425"],
    details: ["360° slow-motion video", "Instant sharing", "Custom overlays available", "Attendant included"],
  },
  {
    id: "air-photo-booth",
    name: "Air Photo Booth",
    tagline: "High-resolution prints your guests take home",
    color: "oklch(0.52 0.17 250)",
    emoji: "🖼️",
    popupImages: [images.misc.photoBoothAir, images.misc.photoBooth360],
    pricing: ["Ask for current pricing"],
    details: ["4x6 high-resolution prints", "Fits up to 6–8 people", "Take-home keepsakes"],
  },
];

export default function EntertainmentSection() {
  const [selected, setSelected] = useState<EntertainmentItem | null>(null);

  return (
    <>
      <section id="entertainment" className="py-20" style={{ background: "oklch(0.97 0.01 280)" }}>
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
              style={{ background: "oklch(0.48 0.20 285 / 0.1)", color: "oklch(0.48 0.20 285)", fontFamily: "'Nunito', sans-serif" }}
            >
              Shows &amp; Entertainment
            </div>
            <h2 style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}>
              Live <span style={{ color: "oklch(0.48 0.20 285)" }}>Entertainment</span>
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Bring a show to your event. Tap any option for pricing and details.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {entertainmentList.map((s, i) => (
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
                  <h3 className="font-bold mb-1 leading-tight" style={{ fontFamily: "'Fredoka One', cursive", color: "white", fontSize: "1rem" }}>
                    {s.name}
                  </h3>
                  <p className="text-xs leading-snug opacity-95 mb-3" style={{ color: "white", fontFamily: "'Nunito', sans-serif" }}>
                    {s.tagline}
                  </p>
                  <span
                    className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: "white", fontFamily: "'Nunito', sans-serif" }}
                  >
                    <Phone size={12} /> Tap to book
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="tel:+19724394895"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white"
              style={{ background: "oklch(0.48 0.20 285)", fontFamily: "'Fredoka One', cursive", boxShadow: "0 8px 24px oklch(0.48 0.20 285 / 0.4)" }}
            >
              <Phone size={18} /> Book Entertainment — (972) 439-4895
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden w-full max-w-lg max-h-[88vh] overflow-y-auto"
            >
              <div className="p-6 relative" style={{ background: selected.color }}>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.25)", color: "white" }}
                >
                  <X size={20} />
                </button>
                <div className="text-4xl mb-3">{selected.emoji}</div>
                <h3 style={{ fontFamily: "'Fredoka One', cursive", color: "white", fontSize: "1.8rem" }}>{selected.name}</h3>
                <p style={{ color: "rgba(255,255,255,0.85)", fontFamily: "'Nunito', sans-serif" }}>{selected.tagline}</p>
              </div>

              {selected.popupImages.length > 0 && (
                <div className="flex gap-2 p-2 overflow-x-auto overflow-y-hidden snap-x snap-mandatory" style={{ scrollbarWidth: "none", touchAction: "pan-x", overscrollBehaviorX: "contain", WebkitOverflowScrolling: "touch" }}>
                  {selected.popupImages.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${selected.name} example ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="rounded-xl flex-shrink-0 snap-center"
                      style={{ width: "min(60vw, 240px)", aspectRatio: "3 / 4", objectFit: "cover", objectPosition: "center top" }}
                    />
                  ))}
                </div>
              )}

              <div className="p-6">
                <h4 className="font-bold mb-3" style={{ fontFamily: "'Fredoka One', cursive", color: "oklch(0.18 0.02 250)" }}>Pricing</h4>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {selected.pricing.map((p) => (
                    <div key={p} className="text-center py-2 rounded-xl" style={{ background: "oklch(0.97 0.01 280)", color: selected.color, fontFamily: "'Nunito', sans-serif", fontWeight: 700 }}>
                      {p}
                    </div>
                  ))}
                </div>
                <h4 className="font-bold mb-3" style={{ fontFamily: "'Fredoka One', cursive", color: "oklch(0.18 0.02 250)" }}>What's Included</h4>
                <ul className="space-y-2 mb-6">
                  {selected.details.map((d) => (
                    <li key={d} className="flex gap-2 text-gray-600" style={{ fontFamily: "'Nunito', sans-serif" }}>
                      <span style={{ color: selected.color }}>✓</span> {d}
                    </li>
                  ))}
                </ul>
                <a
                  href="tel:+19724394895"
                  className="block text-center py-4 rounded-full font-bold text-white"
                  style={{ background: selected.color, fontFamily: "'Fredoka One', cursive" }}
                >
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
