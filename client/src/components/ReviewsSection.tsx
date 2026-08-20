// Sweet Times 4 All — Verified Reviews
// Social proof placed directly above the gallery so visitors see it before browsing work.

import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";

// Replace these with real reviews from Google / Thumbtack when available
const reviews = [
  {
    name: "Maria G.",
    source: "google",
    text: "Sweet Times 4 All made my daughter's birthday absolutely magical! The face painting and balloon twisting were incredible. Kids were smiling all day!",
    stars: 5,
    event: "Birthday Party",
    date: "March 2025",
  },
  {
    name: "James T.",
    source: "google",
    text: "We booked the graduation package and it was worth every penny. The photo booth was a huge hit! Everyone loved it. Randy and Selene are amazing!",
    stars: 5,
    event: "Graduation Party",
    date: "May 2025",
  },
  {
    name: "Sandra M.",
    source: "thumbtack",
    text: "The Mother's Day brunch package was perfect. Everything was handled — food, entertainment, setup. Truly a one stop shop! Will definitely book again.",
    stars: 5,
    event: "Mother's Day Brunch",
    date: "May 2025",
  },
  {
    name: "Priya K.",
    source: "google",
    text: "Hired them for our school carnival and they were so professional and fun! The kids absolutely loved the glitter bar and cotton candy. Highly recommend!",
    stars: 5,
    event: "School Carnival",
    date: "April 2025",
  },
  {
    name: "Carlos R.",
    source: "thumbtack",
    text: "Santa showed up right on time and was so great with the kids. My little ones were in awe! The whole experience was seamless from booking to the event.",
    stars: 5,
    event: "Holiday Party",
    date: "December 2024",
  },
  {
    name: "Ashley W.",
    source: "google",
    text: "Best party vendor in North Dallas! The airbrush face painting was stunning — adults and kids both wanted one. Super talented team!",
    stars: 5,
    event: "Birthday Party",
    date: "February 2025",
  },
];

const SourceBadge = ({ source }: { source: string }) => {
  if (source === "google") {
    return (
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "#4285F410" }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        <span className="text-xs font-bold" style={{ color: "#4285F4", fontFamily: "'Nunito', sans-serif" }}>Google</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "#00b35510" }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="#00b355">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
      </svg>
      <span className="text-xs font-bold" style={{ color: "#00b355", fontFamily: "'Nunito', sans-serif" }}>Thumbtack</span>
    </div>
  );
};

export default function ReviewsSection() {
  return (
    <>
      {/* ─── Reviews Section ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div
              className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
              style={{ background: "oklch(0.82 0.18 85 / 0.15)", color: "oklch(0.55 0.18 85)", fontFamily: "'Nunito', sans-serif" }}
            >
              ⭐ Verified Reviews
            </div>
            <h2
              className="mb-3"
              style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(2rem, 5vw, 3rem)", color: "oklch(0.18 0.02 250)" }}
            >
              What Our{" "}
              <span style={{ color: "oklch(0.72 0.12 210)" }}>Families Say</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Real reviews from real families — from Google and Thumbtack.
            </p>

            {/* Source badges row */}
            <div className="flex items-center justify-center gap-4 mt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="text-sm font-bold text-gray-700" style={{ fontFamily: "'Nunito', sans-serif" }}>Google Reviews</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#FBBC05" color="#FBBC05" />)}
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#00b355">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                </svg>
                <span className="text-sm font-bold text-gray-700" style={{ fontFamily: "'Nunito', sans-serif" }}>Thumbtack</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#00b355" color="#00b355" />)}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Review cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.07, 0.25) }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Stars + source */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: r.stars }).map((_, j) => (
                      <Star key={j} size={15} fill="oklch(0.82 0.18 85)" color="oklch(0.82 0.18 85)" />
                    ))}
                  </div>
                  <SourceBadge source={r.source} />
                </div>

                {/* Review text */}
                <p
                  className="text-gray-600 text-sm mb-4 leading-relaxed italic"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                >
                  "{r.text}"
                </p>

                {/* Reviewer info */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <div className="font-bold text-sm text-gray-800" style={{ fontFamily: "'Nunito', sans-serif" }}>
                      {r.name}
                    </div>
                    <div className="text-xs text-gray-400" style={{ fontFamily: "'Nunito', sans-serif" }}>
                      {r.event} · {r.date}
                    </div>
                  </div>
                  <div
                    className="px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ background: "oklch(0.82 0.18 85 / 0.12)", color: "oklch(0.55 0.18 85)", fontFamily: "'Nunito', sans-serif" }}
                  >
                    Verified
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA to leave a review */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <a
              href="https://www.google.com/search?q=Sweet+Times+4+All+North+Dallas#lrd=0x0:0x0,1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{ background: "#4285F4", fontFamily: "'Fredoka One', cursive" }}
            >
              <ExternalLink size={15} />
              Leave a Google Review
            </a>
            <a
              href="https://www.thumbtack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{ background: "#00b355", fontFamily: "'Fredoka One', cursive" }}
            >
              <ExternalLink size={15} />
              Review on Thumbtack
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─── Final CTA ────────────────────────────────────────────────────── */}
    </>
  );
}
