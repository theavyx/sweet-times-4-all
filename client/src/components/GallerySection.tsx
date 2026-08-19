// Sweet Times 4 All — Gallery Section
// Animated category filter tabs with smooth transitions between service photo sets
// Lightbox for full-screen view

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { images, clientGallery } from "@/lib/images";


type Category = "all" | "face-painting" | "glitter" | "balloon-twisting" | "characters" | "entertainment" | "games" | "food" | "photo-booths";

const categories: { id: Category; label: string; emoji: string; color: string }[] = [
  { id: "all",           label: "All Photos",    emoji: "📸", color: "#ff6b9d" },
  { id: "face-painting", label: "Face Painting",  emoji: "🎨", color: "#4d96ff" },
  { id: "glitter",       label: "Glitter Bar",    emoji: "✨", color: "#c77dff" },
  { id: "balloon-twisting", label: "Balloon Twisting", emoji: "🎈", color: "#22a06b" },
  { id: "characters",    label: "Characters",     emoji: "🎭", color: "#e8195a" },
  { id: "entertainment", label: "Entertainment",  emoji: "🎪", color: "#7c3aed" },
  { id: "games",         label: "Games & Events", emoji: "🎯", color: "#0ea5e9" },
  { id: "food",          label: "Food & Treats",  emoji: "🍭", color: "#22c55e" },
  { id: "photo-booths",  label: "Photo Booths",   emoji: "📷", color: "#f97316" },
];

const photosByCategory: Record<Category, string[]> = {
  "all": [
    clientGallery.balloonTwisting[0],
    clientGallery.djKaraoke[0],
    clientGallery.partyCharacters[0],
    clientGallery.reptileAdventure,
    clientGallery.cottonCandyArt[0],
    clientGallery.concessions[0],
    clientGallery.clownShow,
    clientGallery.caricatures,
    images.gallery.facePainting1,
    images.gallery.facePainting2,
    images.gallery.facePainting3,
    images.gallery.facePainting4,
    images.gallery.facePainting5,
    images.gallery.facePainting6,
    images.gallery.glitterBar1,
    images.gallery.glitterBar2,
    images.gallery.santa1,
    images.gallery.santa2,
    images.gallery.santa3,
    images.gallery.easter1,
    images.gallery.foodSnacks1,
    images.gallery.foodSnacks2,
    `/images/misc/IMG_1889.webp`,
    `/images/gallery/IMG_1890.webp`,
    `/images/gallery/IMG_1891.webp`,
    `/images/misc/IMG_1892.webp`,
    `/images/gallery/IMG_1894.webp`,
    `/images/gallery/IMG_1895.webp`,
    `/images/misc/IMG_1896.webp`,
    `/images/misc/IMG_1897.webp`,
    `/images/misc/IMG_1898.webp`,
    `/images/misc/IMG_1899.webp`,
    `/images/misc/IMG_1900.webp`,
    `/images/gallery/IMG_1901.webp`,
  ],
  "face-painting": [
    images.gallery.facePainting1,
    images.gallery.facePainting2,
    images.gallery.facePainting3,
    images.gallery.facePainting4,
    images.gallery.facePainting5,
    images.gallery.facePainting6,
    images.misc.airbrushService,
  ],
  "glitter": [
    images.gallery.glitterBar1,
    images.gallery.glitterBar2,
    images.misc.glitterService2,
    images.misc.glitterService3,
  ],
  "characters": [
    ...clientGallery.partyCharacters,
    images.gallery.santa1,
    images.gallery.santa2,
    images.gallery.santa3,
    images.gallery.easter1,
    images.addons.characterRentals,
    images.addons.characterRentals2,
  ],
  "food": [
    ...clientGallery.concessions,
    ...clientGallery.cottonCandyArt,
    images.gallery.foodSnacks1,
    images.gallery.foodSnacks2,
    images.misc.cottonCandyService,
  ],
  "balloon-twisting": clientGallery.balloonTwisting,
  "entertainment": [
    clientGallery.djKaraoke[0],
    clientGallery.djKaraoke[1],
    clientGallery.clownShow,
    clientGallery.reptileAdventure,
    clientGallery.caricatures,
  ],
  "games": [
    images.misc.photoBoothService20,
    images.gallery.foodSnacks1,
    images.gallery.foodSnacks2,
  ],

  "photo-booths": [
    images.misc.photoBoothService,
    images.misc.photoBoothService2,
    images.misc.photoBoothService3,
    images.misc.photoBoothService4,
    images.misc.photoBoothService5,
    images.misc.photoBoothService6,
    images.misc.photoBoothService7,
    images.misc.photoBoothService8,
    images.misc.photoBoothService9,
    images.misc.photoBoothService10,
    images.misc.photoBoothService11,
    images.misc.photoBoothService12,
  ],
};

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentPhotos = photosByCategory[activeCategory];
  const activeCat = categories.find((c) => c.id === activeCategory)!;

  const prev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + currentPhotos.length) % currentPhotos.length);
    }
  };
  const next = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % currentPhotos.length);
    }
  };

  return (
    <section id="gallery" className="py-20" style={{ background: "oklch(0.18 0.02 250)" }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
            style={{ background: "oklch(0.82 0.18 85 / 0.2)", color: "oklch(0.82 0.18 85)", fontFamily: "'Nunito', sans-serif" }}
          >
            📸 Real Events, Real Smiles
          </div>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            See the
            <span style={{ color: "oklch(0.82 0.18 85)" }}> Magic</span> We Create
          </h2>
          <p className="text-white/60 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.05rem" }}>
            Browse real photos from our events — filter by service to see what we do best!
          </p>
        </motion.div>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex md:flex-wrap md:justify-center gap-2 mb-10 overflow-x-auto md:overflow-x-visible flex-nowrap md:flex-wrap px-1 pb-2 md:pb-0"
          style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105 flex-shrink-0 whitespace-nowrap"
                style={{
                  background: isActive ? cat.color : "rgba(255,255,255,0.1)",
                  color: isActive ? "white" : "rgba(255,255,255,0.65)",
                  fontFamily: "'Nunito', sans-serif",
                  boxShadow: isActive ? `0 4px 16px ${cat.color}60` : "none",
                  border: isActive ? "none" : "1px solid rgba(255,255,255,0.15)",
                }}
              >
                {cat.emoji} {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Active category label */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + "-label"}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.2 }}
            className="mb-6 flex items-center gap-2"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ background: activeCat.color }}
            />
            <span
              className="text-white/70 text-sm font-semibold"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              {activeCat.label} — {currentPhotos.length} photos
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Photo grid with animated transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3"
          >
            {currentPhotos.map((img, i) => (
              <motion.div
                key={img + i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: Math.min(i * 0.03, 0.25), duration: 0.3 }}
                className="break-inside-avoid cursor-pointer overflow-hidden rounded-xl group"
                onClick={() => setLightboxIndex(i)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={img}
                    alt={`${activeCat.label} photo ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ display: "block" }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center"
                    style={{ background: `${activeCat.color}30` }}
                  >
                    <div
                      className="text-white text-xs font-bold px-3 py-1 rounded-full"
                      style={{ background: "rgba(0,0,0,0.5)", fontFamily: "'Nunito', sans-serif" }}
                    >
                      View Full
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Instagram + Google Reviews CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://instagram.com/sweetimes4all"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all duration-200 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
              fontFamily: "'Fredoka One', cursive",
            }}
          >
            📸 Follow @sweetimes4all
          </a>
          <a
            href="https://www.google.com/search?q=Sweet+Times+4+All+North+Dallas#lrd=0x0:0x0,1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all duration-200 hover:scale-105"
            style={{
              background: "#4285F4",
              fontFamily: "'Fredoka One', cursive",
            }}
          >
            ⭐ Leave Us a Google Review
          </a>
        </motion.div>

        {/* 5-star banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 rounded-2xl p-6 text-center"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-2xl">⭐</span>
            ))}
          </div>
          <p className="text-white font-bold text-lg mb-1" style={{ fontFamily: "'Fredoka One', cursive" }}>
            Loved by families across North Dallas!
          </p>
          <p className="text-white/60 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Happy with your experience? Your review helps other families find us — and we'd love to hear from you!
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.92)" }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
            >
              <ChevronLeft size={24} />
            </button>
            <motion.img
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              src={currentPhotos[lightboxIndex]}
              alt="Gallery"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
            >
              <ChevronRight size={24} />
            </button>
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
            >
              <X size={20} />
            </button>
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              {lightboxIndex + 1} / {currentPhotos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
