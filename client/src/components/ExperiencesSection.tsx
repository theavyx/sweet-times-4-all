// Sweet Times 4 All — Experiences Section
// Community-driven proof band: real events, real guests, real crew.
// Collages are branded client compositions shown at their natural 3:4 ratio,
// so no cell, face or @sweetimes4all handle is ever cropped out.

import { motion } from "framer-motion";
import { clientGallery, images } from "@/lib/images";

interface Experience {
  src: string;
  title: string;
  blurb: string;
  color: string;
}

const experiences: Experience[] = [
  {
    src: images.misc.gamesEvents,
    title: "Games & Group Events",
    blurb: "Tug-of-war, hoops and hosted games that get every kid involved.",
    color: "oklch(0.45 0.16 210)",
  },
  {
    src: clientGallery.balloonTwisting[0],
    title: "Balloon Twisting",
    blurb: "Hats, swords and sculptures handed out all afternoon.",
    color: "oklch(0.42 0.16 150)",
  },
  {
    src: images.gallery.facePainting1,
    title: "Face Painting",
    blurb: "Designs for toddlers through grown-ups, done on the spot.",
    color: "oklch(0.48 0.20 340)",
  },
  {
    src: clientGallery.djKaraoke[0],
    title: "DJ & Karaoke",
    blurb: "Lights, sound and a mic for everyone brave enough.",
    color: "oklch(0.42 0.18 285)",
  },
  {
    src: clientGallery.concessions[0],
    title: "Concessions & Treats",
    blurb: "Cotton candy, popcorn, shaved ice and full snack carts.",
    color: "oklch(0.45 0.16 40)",
  },
  {
    src: clientGallery.reptileAdventure,
    title: "Reptile Adventure",
    blurb: "Big and small reptiles, bunnies and guinea pigs to meet.",
    color: "oklch(0.42 0.15 145)",
  },
];

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="py-20" style={{ background: "oklch(0.98 0.005 250)" }}>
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
            style={{
              background: "oklch(0.45 0.16 210 / 0.12)",
              color: "oklch(0.40 0.16 210)",
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            Real Events, Real Guests
          </div>
          <h2
            style={{
              fontFamily: "'Fredoka One', cursive",
              fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)",
              color: "oklch(0.18 0.02 250)",
            }}
          >
            The Kind of Day <span style={{ color: "oklch(0.55 0.20 340)" }}>We Create</span>
          </h2>
          <p
            className="mt-3 max-w-2xl mx-auto"
            style={{ fontFamily: "'Nunito', sans-serif", color: "oklch(0.42 0.02 250)", fontSize: "1.05rem" }}
          >
            Backyard birthdays, school carnivals, church festivals and company family days
            across North Dallas — here's what those days actually look like.
          </p>
        </motion.div>

        <div
          className="flex gap-5 overflow-x-auto overflow-y-hidden snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:snap-none pb-4 md:pb-0 px-1"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-x",
            overscrollBehaviorX: "contain",
            scrollPaddingLeft: "0.25rem",
          }}
        >
          {experiences.map((e) => (
            <figure
              key={e.title}
              className="flex-shrink-0 md:flex-shrink w-[78vw] sm:w-[52vw] md:w-auto rounded-2xl overflow-hidden bg-white snap-center md:snap-align-none"
              style={{ boxShadow: "0 8px 26px rgba(0,0,0,0.10)" }}
            >
              <img
                src={e.src}
                alt={e.title}
                loading="lazy"
                decoding="async"
                className="w-full block"
                style={{ aspectRatio: "3 / 4", objectFit: "cover", objectPosition: "center center" }}
              />
              <figcaption className="p-5">
                <h3
                  className="mb-1"
                  style={{ fontFamily: "'Fredoka One', cursive", color: e.color, fontSize: "1.15rem" }}
                >
                  {e.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    color: "oklch(0.40 0.02 250)",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                  }}
                >
                  {e.blurb}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-transform hover:scale-105"
            style={{
              background: "oklch(0.55 0.20 340)",
              fontFamily: "'Fredoka One', cursive",
              boxShadow: "0 8px 24px oklch(0.55 0.20 340 / 0.35)",
            }}
          >
            📸 Browse the Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
}
