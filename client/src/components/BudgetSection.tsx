// Sweet Times 4 All — Party on a Budget Section
// Accessible but not the main focus — clean, simple, clearly labeled

import { motion } from "framer-motion";
import { budgetOptions } from "@/lib/packages";

export default function BudgetSection() {
  return (
    <section id="budget" className="py-20 bg-white">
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
            style={{ background: "oklch(0.65 0.15 150 / 0.15)", color: "oklch(0.45 0.15 150)", fontFamily: "'Nunito', sans-serif" }}
          >
            💰 Budget-Friendly Options
          </div>
          <h2 className="section-title mb-4">
            Party on a
            <br />
            <span style={{ color: "oklch(0.65 0.15 150)" }}>Budget</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif", fontSize: "1.05rem" }}>
            Great parties don't have to break the bank. These accessible options are perfect for smaller gatherings and tight budgets.
          </p>
        </motion.div>

        {/* Budget Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {budgetOptions.map((option, i) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.05, 0.15) }}
              className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:border-green-200 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={option.image}
                  alt={option.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="text-lg font-bold mb-1" style={{ fontFamily: "'Fredoka One', cursive" }}>
                  {option.emoji} {option.name}
                </div>
                <div
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "'Fredoka One', cursive", color: "oklch(0.65 0.15 150)" }}
                >
                  {typeof option.price === "number" ? `$${option.price}` : option.price}
                </div>
                <p className="text-xs text-gray-500 mb-3" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  {option.description}
                </p>
                <a
                  href="tel:+19724394895"
                  className="w-full py-2 rounded-full text-sm font-bold text-center block transition-all duration-200 hover:scale-105"
                  style={{
                    background: "oklch(0.65 0.15 150 / 0.15)",
                    color: "oklch(0.45 0.15 150)",
                    fontFamily: "'Fredoka One', cursive",
                    border: "2px solid oklch(0.65 0.15 150 / 0.3)",
                  }}
                >
                  Get Info
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-gray-400 text-sm" style={{ fontFamily: "'Nunito', sans-serif" }}>
            * Budget options cannot be combined with other offers. Based on 2-hour service. Taxes & fees apply.
          </p>
          <p className="text-gray-500 text-sm mt-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Want more? Check out our <button
              onClick={() => document.querySelector("#packages")?.scrollIntoView({ behavior: "smooth" })}
              className="font-bold underline"
              style={{ color: "oklch(0.72 0.22 340)" }}
            >full packages</button> for the complete experience!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
