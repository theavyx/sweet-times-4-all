// Sweet Times 4 All — About Us Section
// Family-owned story: Randy & Selene, one stop party shop, stress-free booking
// Founders photo (Selene & Randy) placed beside the story text

import { motion } from "framer-motion";
import { Heart, Star, Sparkles } from "lucide-react";

const FOUNDERS_PHOTO = "/images/team/team-founders-01.webp";

const teamBoards = [
  { src: "/images/team/team-staff-01.webp",            alt: "Sweet Times 4 All staff team" },
  { src: "/images/team/team-face-painters-01.webp",    alt: "Sweet Times 4 All face painters" },
  { src: "/images/team/team-face-painters-02.webp",    alt: "More Sweet Times 4 All face painters" },
  { src: "/images/team/team-balloon-twisters-01.webp", alt: "Sweet Times 4 All balloon twisters" },
  { src: "/images/team/team-caricaturists-01.webp",    alt: "Sweet Times 4 All caricature artists" },
  { src: "/images/team/team-other-artists-01.webp",    alt: "Other Sweet Times 4 All performers" },
];

const values = [
  {
    icon: <Heart size={28} />,
    title: "Family-Owned & Operated",
    text: "Sweet Times 4 All was built by Randy and Selene with one simple dream: to give every family the celebration they deserve — without the stress of juggling multiple vendors.",
  },
  {
    icon: <Star size={28} />,
    title: "Full-Service Celebrations",
    text: "From face painting and balloons to catering and characters, we handle every detail so you can be fully present for the moments that matter most.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Stress-Free Booking",
    text: "One call. One team. One unforgettable party. We believe booking your child's celebration should be exciting — not overwhelming.",
  },
];

export default function MissionSection() {
  return (
    <section
      id="about"
      className="py-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, oklch(0.97 0.01 280) 0%, oklch(0.99 0.005 100) 100%)",
      }}
    >
      {/* Subtle rainbow top border */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.72 0.22 340), oklch(0.82 0.18 85), oklch(0.72 0.12 210), oklch(0.72 0.22 340))",
        }}
      />

      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
            style={{
              background: "oklch(0.72 0.22 340 / 0.1)",
              color: "oklch(0.60 0.22 340)",
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            Meet the Family Behind the Magic
          </div>
          <h2
            className="mb-3"
            style={{
              fontFamily: "'Fredoka One', cursive",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "oklch(0.18 0.02 250)",
            }}
          >
            About{" "}
            <span style={{ color: "oklch(0.72 0.22 340)" }}>Sweet Times 4 All</span>
          </h2>
        </motion.div>

        {/* Two-column: story text + mascot */}
        <div className="flex flex-col lg:flex-row items-center gap-10 mb-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-xl"
          >
            <p
              className="text-gray-600 mb-5 leading-relaxed"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
            >
              Hi, we're <strong>Randy and Selene</strong> — a husband and wife team passionate about creating
              unforgettable celebrations for families across North Dallas. We started Sweet Times 4 All
              because we believe every child deserves a magical party, and every parent deserves peace of mind.
            </p>
            <p
              className="text-gray-600 leading-relaxed"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
            >
              Whether it's a birthday bash, a school carnival, or a corporate family day — our team brings
              the fun, the food, and the full experience so you can focus on what matters most: making
              memories with the people you love.
            </p>
            <p
              className="text-gray-600 leading-relaxed mt-5"
              style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.05rem", lineHeight: 1.8 }}
            >
              It started with just two people and a big dream — bringing joy as clowns,
              Cupcake and Sammy. Over 15 years, we discovered incredible people who joined
              our team, and we listened to our clients; their requests inspired us to expand
              our offerings. Today, every service we provide is something we built from their
              needs. We take the headache and the hassle so you can enjoy your event. That's
              why we created your One-Stop Party Shop.
            </p>
          </motion.div>

          {/* Founders photo — Selene & Randy */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "backOut" }}
            className="flex-shrink-0 relative"
          >
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: "radial-gradient(circle, oklch(0.72 0.22 340 / 0.15) 0%, transparent 70%)",
                transform: "scale(1.15)",
              }}
            />
            <img
              src={FOUNDERS_PHOTO}
              alt="Selene and Randy Munro, founders of Sweet Times 4 All"
              loading="lazy"
              decoding="async"
              className="relative"
              style={{
                width: "clamp(260px, 38vw, 420px)",
                aspectRatio: "10 / 9",
                objectFit: "cover",
                objectPosition: "center center",
                borderRadius: "1.5rem",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              }}
            />
          </motion.div>
        </div>

        {/* Value cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.08, 0.2), duration: 0.4 }}
              className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background:
                    i === 0
                      ? "oklch(0.72 0.22 340 / 0.12)"
                      : i === 1
                      ? "oklch(0.82 0.18 85 / 0.15)"
                      : "oklch(0.72 0.12 210 / 0.12)",
                  color:
                    i === 0
                      ? "oklch(0.60 0.22 340)"
                      : i === 1
                      ? "oklch(0.55 0.18 85)"
                      : "oklch(0.50 0.18 210)",
                }}
              >
                {v.icon}
              </div>
              <h3
                className="font-bold mb-2 text-gray-800"
                style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.15rem" }}
              >
                {v.title}
              </h3>
              <p
                className="text-gray-500 text-sm leading-relaxed"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {v.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Meet the team — real people behind the parties */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="text-center mb-6">
            <h3
              style={{
                fontFamily: "'Fredoka One', cursive",
                fontSize: "clamp(1.3rem, 3vw, 1.9rem)",
                color: "oklch(0.18 0.02 250)",
              }}
            >
              Meet the <span style={{ color: "oklch(0.60 0.22 340)" }}>Team</span>
            </h3>
            <p
              className="mt-2 max-w-xl mx-auto"
              style={{ fontFamily: "'Nunito', sans-serif", color: "oklch(0.42 0.02 250)" }}
            >
              Face painters, balloon twisters, caricaturists and performers — the people
              who show up and make your event happen.
            </p>
          </div>

          <div
            className="flex gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory md:grid md:grid-cols-3 lg:grid-cols-6 md:overflow-visible md:snap-none pb-3 md:pb-0 px-1"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
              touchAction: "pan-x",
              overscrollBehaviorX: "contain",
            }}
          >
            {teamBoards.map((t) => (
              <div
                key={t.src}
                className="flex-shrink-0 md:flex-shrink w-[62vw] sm:w-[40vw] md:w-auto snap-center md:snap-align-none"
              >
                <img
                  src={t.src}
                  alt={t.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full"
                  style={{
                    aspectRatio: "2 / 3",
                    objectFit: "cover",
                    borderRadius: "1rem",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.10)",
                    background: "white",
                  }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => {
                document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
              style={{
                background: "oklch(0.72 0.12 210)",
                color: "white",
                fontFamily: "'Fredoka One', cursive",
                boxShadow: "0 4px 16px oklch(0.72 0.12 210 / 0.3)",
              }}
            >
              👨‍👩‍👧 See Our Work
            </button>
            <a
              href="tel:+19724394895"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all hover:scale-105 border-2"
              style={{
                borderColor: "oklch(0.72 0.22 340)",
                color: "oklch(0.60 0.22 340)",
                fontFamily: "'Fredoka One', cursive",
              }}
            >
              📞 Call Us: (972) 439-4895
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
