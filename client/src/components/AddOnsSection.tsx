// Sweet Times 4 All — Add-Ons Section
// Scrollable cards with hover animation and "add to party" feel

import { motion } from "framer-motion";
import { addOns } from "@/lib/packages";
import { images } from "@/lib/images";


const featuredAddOns = [
  {
    id: "glitter-bar",
    name: "Glitter Bar",
    emoji: "💫",
    price: "From $300",
    description: "Cosmetic-grade glitter applied by professional makeup artists. Dazzling looks for all ages!",
    image: images.gallery.glitterBar1,
    color: "oklch(0.72 0.22 340)",
  },
  {
    id: "cotton-candy-art",
    name: "Cotton Candy Art",
    emoji: "🍭",
    price: "$430 / 2 hrs",
    description: "15–20 creative cotton candy sculptures per hour. Flowers, animals, and more!",
    image: images.misc.cottonCandyService,
    color: "oklch(0.82 0.18 85)",
  },
  {
    id: "karaoke-dj",
    name: "DJ / Karaoke",
    emoji: "🎤",
    price: "$375",
    description: "Professional DJ or karaoke setup to keep the energy high all night long!",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
    color: "oklch(0.72 0.12 210)",
  },
  {
    id: "chocolate-fountain",
    name: "Chocolate Fountain",
    emoji: "🍫",
    price: "$385",
    description: "Flowing chocolate fountain with dipping treats — the ultimate party indulgence!",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    color: "oklch(0.65 0.15 40)",
  },
  {
    id: "photo-booth-360",
    name: "Photo Booths",
    emoji: "📸",
    price: "Ask for pricing",
    description: "360° video booth, open-air photo booth & more — with lights and props. Create unforgettable memories!",
    image: images.misc.photoBoothService,
    color: "oklch(0.65 0.15 150)",
  },
  {
    id: "balloon-favors",
    name: "Balloon Favors",
    emoji: "🎁",
    price: "$7 each",
    description: "Custom balloon characters — Ninja Turtle, Minion, Grinch & more. Perfect party favors!",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
    color: "oklch(0.72 0.18 60)",
  },
];

export default function AddOnsSection() {
  return (
    <section id="addons" className="py-20" style={{ background: "oklch(0.97 0.005 250)" }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
            style={{ background: "oklch(0.72 0.22 340 / 0.15)", color: "oklch(0.50 0.22 340)", fontFamily: "'Nunito', sans-serif" }}
          >
            ✨ Level Up Your Party
          </div>
          <h2 className="section-title mb-4">
            Supercharge with
            <br />
            <span style={{ color: "oklch(0.72 0.22 340)" }}>Amazing Add-Ons</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.05rem" }}>
            Take your party to the next level with these crowd-pleasing extras. Add any of these to your package!
          </p>
        </motion.div>

        {/* Add-Ons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredAddOns.map((addon, i) => (
            <motion.div
              key={addon.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.06, 0.2) }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm group cursor-pointer"
              whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(0,0,0,0.12)" }}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={addon.image}
                  alt={addon.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3"
                  style={{ background: `linear-gradient(to top, ${addon.color}cc, transparent)` }}
                />
                <div
                  className="absolute bottom-3 left-4 text-white font-bold text-xl"
                  style={{ fontFamily: "'Fredoka One', cursive", textShadow: "0 1px 3px rgba(0,0,0,0.9), 0 1px 0 rgba(0,0,0,0.5)" }}
                >
                  {addon.emoji} {addon.name}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-gray-500 text-sm flex-1 pr-4" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    {addon.description}
                  </p>
                  <div
                    className="text-xl font-bold flex-shrink-0"
                    style={{ fontFamily: "'Fredoka One', cursive", color: addon.color }}
                  >
                    {addon.price}
                  </div>
                </div>
                <a
                  href="tel:+19724394895"
                  className="mt-3 w-full py-2.5 rounded-full text-sm font-bold text-center block transition-all duration-200 hover:scale-105"
                  style={{
                    background: `${addon.color}20`,
                    color: addon.color,
                    fontFamily: "'Fredoka One', cursive",
                    border: `2px solid ${addon.color}40`,
                  }}
                >
                  Add to My Party
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Upsell Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ background: "linear-gradient(135deg, oklch(0.82 0.18 85 / 0.15), oklch(0.72 0.22 340 / 0.1))", border: "2px dashed oklch(0.82 0.18 85 / 0.4)" }}
        >
          <div>
            <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Fredoka One', cursive" }}>
              🎁 Want to upgrade your package?
            </h3>
            <p className="text-gray-500 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Add waterproof face painting, glitter bar, cotton candy art, balloon favors, DJ, or chocolate fountain to any package!
            </p>
          </div>
          <a
            href="tel:+19724394895"
            className="btn-pink px-8 py-3 flex-shrink-0 text-center"
          >
            📞 Call to Customize
          </a>
        </motion.div>
      </div>
    </section>
  );
}
