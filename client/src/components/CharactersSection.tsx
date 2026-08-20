// Sweet Times 4 All — Character Visits Section
// Renamed from "Character Rentals" → "Character Visits"
// Animated falling snow overlay (CSS keyframes)
// Each character has its own tile with photo placeholder ready for real images
// id="characters" for navbar anchor

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Snowflake } from "lucide-react";
import { images } from "@/lib/images";

interface Character {
  id: string;
  name: string;
  tagline: string;
  color: string;
  accentColor: string;
  textColor: string;
  emoji: string;
  icon: string; // CDN URL for the character icon/photo
  popupImages: string[];
  pricing: string[];
  details: string[];
  hasSnow?: boolean;
}

const characterList: Character[] = [
  {
    id: "easter-bunny",
    name: "Easter Bunny Visit",
    tagline: "Hop into the fun with the Easter Bunny!",
    color: "#22c55e",
    accentColor: "#16a34a",
    textColor: "white",
    emoji: "🐰",
    icon: images.characters.easterBunny,
    popupImages: [images.characters.easterBunny, images.gallery.easter1],
    pricing: ["1 Hour Visit — call for pricing", "Photo ops included", "Custom appearances available"],
    details: [
      "Full Easter Bunny costume",
      "Photo opportunities with kids",
      "Egg hunt coordination available",
      "Perfect for Easter events & spring parties",
      "Available for corporate & community events",
    ],
  },
  {
    id: "santa-claus",
    name: "Santa Claus Visit",
    tagline: "Ho ho ho! Santa comes to your party!",
    color: "#e8195a",
    accentColor: "#be123c",
    textColor: "white",
    emoji: "🎅",
    icon: images.characters.santaVisit,
    popupImages: [images.characters.santaVisit, images.gallery.santa1, images.gallery.santa2, images.gallery.santa3],
    pricing: ["1 Hour Visit — call for pricing", "Photo ops included", "Custom appearances available"],
    details: [
      "Authentic Santa Claus costume",
      "Photo opportunities with children",
      "Gift distribution available",
      "Perfect for holiday parties & events",
      "Available for corporate & community events",
    ],
    hasSnow: true,
  },
  {
    id: "character-visits",
    name: "Character Visits",
    tagline: "Your favorite characters come to life!",
    color: "#8b5cf6",
    accentColor: "#7c3aed",
    textColor: "white",
    emoji: "🎭",
    icon: images.addons.characterRentals,
    popupImages: [images.addons.characterRentals, images.addons.characterRentals2, images.budget.characterRentalPricing],
    pricing: ["Visit pricing — call for quote", "Multiple characters available", "Costume + performer included"],
    details: [
      "Minion, Elmo, Olaf, Buzz Lightyear & more",
      "Peppa Pig, Paw Patrol, Grinch & more",
      "Costumes include accessories",
      "Performer stays for full visit duration",
      "Budget-friendly options available",
    ],
  },
];

// Snowflake animation component
function SnowOverlay() {
  const flakes = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${4 + Math.random() * 4}s`,
    size: `${10 + Math.random() * 14}px`,
    opacity: 0.5 + Math.random() * 0.5,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {flakes.map((f) => (
        <div
          key={f.id}
          className="absolute text-white select-none"
          style={{
            left: f.left,
            top: "-20px",
            fontSize: f.size,
            opacity: f.opacity,
            animation: `snowfall ${f.duration} linear ${f.delay} infinite`,
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
}

function CharacterPopup({ character, onClose }: { character: Character; onClose: () => void }) {
  const [activeImg, setActiveImg] = useState(0);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-3"
      style={{ background: "rgba(0,0,0,0.82)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.88, y: 30 }}
        transition={{ duration: 0.28, ease: "backOut" }}
        className="bg-white rounded-3xl overflow-hidden w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2" style={{ background: character.color }} />
        <div className="relative bg-gray-50">
          <img
            src={character.popupImages[activeImg]}
            alt={character.name}
            className="w-full object-contain max-h-[55vh]"
            loading="lazy"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
          >
            <X size={18} />
          </button>
        </div>

        {character.popupImages.length > 1 && (
          <div className="flex gap-2 px-5 py-3 overflow-x-auto overflow-y-hidden snap-x snap-mandatory" style={{ scrollbarWidth: "none", touchAction: "pan-x", overscrollBehaviorX: "contain", WebkitOverflowScrolling: "touch" }}>
            {character.popupImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all"
                style={{ borderColor: activeImg === i ? character.color : "transparent" }}
              >
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        )}

        <div className="p-6">
          <h3 className="text-2xl mb-1" style={{ fontFamily: "'Fredoka One', cursive", color: character.color }}>
            {character.emoji} {character.name}
          </h3>
          <p className="text-gray-500 text-sm mb-5" style={{ fontFamily: "'Nunito', sans-serif" }}>
            {character.tagline}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            <div className="rounded-2xl p-4" style={{ background: `${character.color}12` }}>
              <h4 className="font-bold mb-3 text-sm uppercase tracking-wide" style={{ color: character.color, fontFamily: "'Nunito', sans-serif" }}>
                Pricing
              </h4>
              <ul className="space-y-1.5">
                {character.pricing.map((p, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    <span style={{ color: character.color, fontWeight: 700 }}>$</span> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-sm uppercase tracking-wide text-gray-500" style={{ fontFamily: "'Nunito', sans-serif" }}>
                What's Included
              </h4>
              <ul className="space-y-1.5">
                {character.details.map((d, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-start gap-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    <span style={{ color: character.color, fontWeight: 700 }}>✓</span> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href="tel:+19724394895"
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white transition-all hover:scale-105"
            style={{ background: character.color, fontFamily: "'Fredoka One', cursive", fontSize: "1.1rem" }}
          >
            <Phone size={18} />
            Book {character.name} — (972) 439-4895
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CharactersSection() {
  const [selected, setSelected] = useState<Character | null>(null);

  return (
    <>
      {/* Snowfall keyframe injected once */}
      <style>{`
        @keyframes snowfall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
      `}</style>

      <section id="characters" className="py-20" style={{ background: "oklch(0.97 0.005 250)" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div
              className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
              style={{ background: "oklch(0.55 0.20 140 / 0.1)", color: "oklch(0.40 0.20 140)", fontFamily: "'Nunito', sans-serif" }}
            >
              Party Characters
            </div>
            <h2
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}
            >
              Magical{" "}
              <span style={{ color: "oklch(0.55 0.20 140)" }}>Character Visits</span>
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Bring your favorite characters to life at your event! Tap any character to see pricing and details.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {characterList.map((char, i) => (
              <motion.button
                key={char.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.06, 0.18), duration: 0.35 }}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelected(char)}
                className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer text-left"
                style={{ background: char.color, minHeight: "260px" }}
              >
                {/* Animated snow for Santa */}
                {char.hasSnow && <SnowOverlay />}

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: `linear-gradient(180deg, transparent 40%, ${char.accentColor}cc 100%)` }}
                />

                {/* Character photo — fills the top portion */}
                <div className="relative w-full h-44 overflow-hidden">
                  <img
                    src={char.icon}
                    alt={char.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Name + tagline */}
                <div className="relative z-10 p-4">
                  <div
                    className="font-bold leading-tight mb-1"
                    style={{ fontFamily: "'Fredoka One', cursive", color: char.textColor, fontSize: "1.1rem", textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
                  >
                    {char.emoji} {char.name}
                  </div>
                  <div
                    className="text-xs leading-snug mb-3"
                    style={{ color: `${char.textColor}cc`, fontFamily: "'Nunito', sans-serif" }}
                  >
                    {char.tagline}
                  </div>
                  <div
                    className="text-xs font-bold px-3 py-1 rounded-full inline-block"
                    style={{ background: "rgba(255,255,255,0.25)", color: char.textColor, fontFamily: "'Nunito', sans-serif" }}
                  >
                    View Details →
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 text-center"
          >
            <a
              href="tel:+19724394895"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{ background: "oklch(0.55 0.20 140)", fontFamily: "'Fredoka One', cursive" }}
            >
              <Phone size={18} />
              Book a Character Visit — (972) 439-4895
            </a>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selected && <CharacterPopup character={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
