// Sweet Times 4 All — Catering & More Section
// 4 subcategory tabs: Food, Concessions, Sweet Treats, Rentals
// Each item: thumbnail tile → tap → popup flyer with full image + details
// Mascot: cotton candy unicorn in the section header

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import { images, clientGallery } from "@/lib/images";

const MASCOT_COTTON_CANDY = "/images/brand/mascot_cotton_candy.webp";

interface CateringItem {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  thumbnail: string;
  flyerImage: string;
  details: string[];
}

type Category = "food" | "concessions" | "sweet-treats" | "rentals";

const categories: { id: Category; label: string; emoji: string }[] = [
  { id: "food", label: "Food", emoji: "🍽️" },
  { id: "concessions", label: "Concessions", emoji: "🍿" },
  { id: "sweet-treats", label: "Sweet Treats", emoji: "🍭" },
  { id: "rentals", label: "Rentals", emoji: "🎪" },
];

const categoryColors: Record<Category, string> = {
  food: "oklch(0.55 0.20 140)",
  concessions: "oklch(0.55 0.20 30)",
  "sweet-treats": "oklch(0.62 0.20 310)",
  rentals: "oklch(0.50 0.18 260)",
};

const items: Record<Category, CateringItem[]> = {
  food: [
    {
      id: "nacho-bar",
      name: "Nacho Snack Bar",
      emoji: "🧀",
      tagline: "Classic nachos with all the toppings",
      thumbnail: images.food.nachoBar,
      flyerImage: images.food.nachoBar,
      details: ["50 servings available", "Chips, cheese, jalapeños, salsa", "Perfect for large groups", "Customizable toppings"],
    },
    {
      id: "mexican-corn",
      name: "Mexican Corn",
      emoji: "🌽",
      tagline: "Street-style elote for your guests",
      thumbnail: clientGallery.concessions[0],
      flyerImage: clientGallery.concessions[0],
      details: ["2 hours / 50 servings — $350", "Street-style preparation", "Served fresh on site"],
    },
    {
      id: "ice-cream-cart",
      name: "Ice Cream Cart",
      emoji: "🍦",
      tagline: "A rolling ice cream stop for the party",
      thumbnail: clientGallery.concessions[1],
      flyerImage: clientGallery.concessions[1],
      details: ["Cart brought to your event", "Ask for current pricing and flavors"],
    },
    {
      id: "aguas-frescas",
      name: "Aguas Frescas",
      emoji: "🥤",
      tagline: "Refreshing Mexican fruit drinks",
      thumbnail: images.food.aguasFrescas,
      flyerImage: images.food.aguasFrescas,
      details: ["Multiple flavors available", "Freshly made", "Perfect for outdoor events", "Served in bulk"],
    },
    {
      id: "tacos-brunch",
      name: "Tacos & Brunch",
      emoji: "🌮",
      tagline: "Authentic tacos for any occasion",
      thumbnail: images.food.tacosBrunch,
      flyerImage: images.food.tacosBrunch,
      details: ["Breakfast & lunch options", "Customizable fillings", "Feeds large groups", "Fresh ingredients"],
    },
    {
      id: "tacos-to-go",
      name: "Tacos To Go",
      emoji: "🌯",
      tagline: "Packaged tacos for easy serving",
      thumbnail: images.food.tacosToGo,
      flyerImage: images.food.tacosToGo,
      details: ["Individual packaging", "Perfect for parties", "Multiple protein options", "Includes sides"],
    },
    {
      id: "mini-pancakes",
      name: "Mini Pancakes",
      emoji: "🥞",
      tagline: "Bite-sized pancakes everyone loves",
      thumbnail: images.food.miniPancakes,
      flyerImage: images.food.miniPancakes,
      details: ["Freshly made on-site", "Toppings included", "Great for brunch events", "Kids love them!"],
    },
    {
      id: "snack-bar",
      name: "Snack Bar",
      emoji: "🍿",
      tagline: "Assorted snacks for all ages",
      thumbnail: images.food.snackBar,
      flyerImage: images.food.snackBar,
      details: ["Variety of snacks", "Customizable selection", "Serves multiple guests", "Great add-on for any event"],
    },
  ],
  concessions: [
    {
      id: "cotton-candy-concession",
      name: "Cotton Candy Cart",
      emoji: "🍬",
      tagline: "Fresh-spun cotton candy for the crowd",
      thumbnail: clientGallery.cottonCandyArt[0],
      flyerImage: clientGallery.cottonCandyArt[0],
      details: ["2 hours / up to 100 — $300", "3 hours / up to 200 — $450", "Spun fresh on site"],
    },
    {
      id: "popcorn-concession",
      name: "Popcorn Cart",
      emoji: "🍿",
      tagline: "Hot buttered popcorn, served fresh",
      thumbnail: clientGallery.concessions[0],
      flyerImage: clientGallery.concessions[0],
      details: ["2 hours / up to 100 — $300", "3 hours / up to 200 — $450"],
    },
    {
      id: "margarita-bar",
      name: "Margarita Bar",
      emoji: "🍹",
      tagline: "Full set-up with a bartender",
      thumbnail: images.budget.margaritaMachine,
      flyerImage: images.budget.margaritaMachine,
      details: ["Full set up with bartender — $550", "Adults only", "Ask about flavors"],
    },
    {
      id: "snow-time",
      name: "Snow Time",
      emoji: "❄️",
      tagline: "Refreshing snow cones with tons of flavors",
      thumbnail: images.food.snowTime,
      flyerImage: images.food.snowTime,
      details: [
        "Fresh shaved ice made to order",
        "Perfect for summer outdoor events",
        "Kids & adults love them",
        "Available flavors: Cherry, Blue Raspberry, Strawberry, Watermelon, Grape, Lemon, Lime, Orange, Peach, Mango, Pineapple, Tiger's Blood, Wedding Cake, Bubblegum, Cotton Candy, Coconut, Passion Fruit, Banana, Cream of Coconut, Root Beer, Dr. Pepper, Spearmint, Sour Apple, Sour Cherry, Sour Watermelon, Sour Grape, Rainbow (mix), and more!",
        "Add cream option available",
        "Mix & match any flavors",
      ],
    },
    {
      id: "snow-flavors",
      name: "Snow Cone Flavors Menu",
      emoji: "🌈",
      tagline: "Full flavor menu for snow cones",
      thumbnail: images.food.snowFlavors,
      flyerImage: images.food.snowFlavors,
      details: [
        "Cherry, Blue Raspberry, Strawberry, Watermelon",
        "Grape, Lemon, Lime, Orange, Peach, Mango",
        "Pineapple, Tiger's Blood, Wedding Cake, Bubblegum",
        "Cotton Candy, Coconut, Passion Fruit, Banana",
        "Root Beer, Dr. Pepper, Spearmint, Sour Apple",
        "Sour Cherry, Sour Watermelon, Sour Grape, Rainbow",
        "Add cream option available — Mix & match any flavors!",
      ],
    },
  ],
  "sweet-treats": [
    {
      id: "sunday-bar",
      name: "Sundae Bar",
      emoji: "🍨",
      tagline: "Build-your-own ice cream sundaes",
      thumbnail: images.food.sundayBar,
      flyerImage: images.food.sundayBar,
      details: ["Multiple ice cream flavors", "Full topping bar", "Whipped cream, sprinkles & more", "Crowd favorite!"],
    },
    {
      id: "chocolate-fountain",
      name: "Chocolate Fountain",
      emoji: "🍫",
      tagline: "A flowing centrepiece guests love",
      thumbnail: images.food.sundayBar,
      flyerImage: images.food.sundayBar,
      details: ["2 hours — $450", "Dippers included", "A showpiece for the dessert table"],
    },
    {
      id: "hot-chocolate-bar",
      name: "Hot Chocolate Bar",
      emoji: "☕",
      tagline: "Cosy cocoa with all the toppings",
      thumbnail: images.food.churros,
      flyerImage: images.food.churros,
      details: ["2 hours — $350", "Hot chocolate + delivery, 5 gallons / 80 cups — $200"],
    },
    {
      id: "cotton-candy-extras",
      name: "Cotton Candy Add-Ons",
      emoji: "✨",
      tagline: "LED wands, push pops & glitter bombs",
      thumbnail: clientGallery.cottonCandyArt[1],
      flyerImage: clientGallery.cottonCandyArt[1],
      details: ["20 LED wands — $50", "20 push pops — $40", "20 cups with LED, personalized — $120", "20 glitter bombs — $50"],
    },
    {
      id: "churros",
      name: "Churros",
      emoji: "🍩",
      tagline: "Fresh-made churros with dipping sauces",
      thumbnail: images.food.churros,
      flyerImage: images.food.churros,
      details: ["Freshly fried on-site", "Cinnamon sugar coated", "Chocolate & caramel dips", "Warm & crispy"],
    },
  ],
  rentals: [
    {
      id: "popcorn-rental",
      name: "Popcorn Machine Rental",
      emoji: "🍿",
      tagline: "Classic popcorn machine for your event",
      thumbnail: images.budget.popcornRental,
      flyerImage: images.budget.popcornRental,
      details: ["Machine + supplies included", "Serves large groups", "Buttered & flavored options", "Easy setup"],
    },
    {
      id: "cotton-candy-rental",
      name: "Cotton Candy Machine Rental",
      emoji: "🩷",
      tagline: "Spin your own cotton candy",
      thumbnail: images.budget.cottonCandyRental,
      flyerImage: images.budget.cottonCandyRental,
      details: ["Machine + sugar included", "Multiple colors available", "Great for kids' parties", "Requires electrical outlet"],
    },
    {
      id: "snow-cone-rental",
      name: "Snow Cone Machine Rental",
      emoji: "❄️",
      tagline: "Shaved ice machine for hot days",
      thumbnail: images.budget.snowConeRental,
      flyerImage: images.budget.snowConeRental,
      details: ["Machine + ice included", "Flavor syrups available", "Perfect for outdoor events", "Requires electrical outlet"],
    },
    {
      id: "margarita-machine",
      name: "Margarita Machine Rental",
      emoji: "🍹",
      tagline: "Frozen drink machine for adult parties",
      thumbnail: images.budget.margaritaMachine,
      flyerImage: images.budget.margaritaMachine,
      details: ["Machine rental only", "Frozen drink capacity", "Perfect for adult events", "Requires electrical outlet"],
    },
    {
      id: "character-rental",
      name: "Character Rentals",
      emoji: "🎭",
      tagline: "Costume character rentals for your event",
      thumbnail: images.budget.characterRentalPricing,
      flyerImage: images.budget.characterRentalPricing,
      details: ["Various characters available", "Costume rental pricing", "Perfect for themed parties", "Call for availability"],
    },
  ],
};

export default function FoodSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("food");
  const [selected, setSelected] = useState<CateringItem | null>(null);
  const color = categoryColors[activeCategory];

  return (
    <>
      <section id="catering" className="py-20 bg-white">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 mb-12">
            {/* Cotton candy mascot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="flex-shrink-0 hidden lg:block"
            >
              <img
                src={MASCOT_COTTON_CANDY}
                alt="Sweet Treats Mascot"
                loading="lazy"
                decoding="async"
                style={{
                  width: "160px",
                  height: "180px",
                  objectFit: "contain",
                  filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.12))",
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center flex-1"
            >
              <div
                className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4"
                style={{ background: "oklch(0.55 0.20 140 / 0.1)", color: "oklch(0.40 0.20 140)", fontFamily: "'Nunito', sans-serif" }}
              >
                Catering & More
              </div>
              <h2
                style={{ fontFamily: "'Fredoka One', cursive", fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", color: "oklch(0.18 0.02 250)" }}
              >
                Food, Treats &{" "}
                <span style={{ color: "oklch(0.55 0.20 140)" }}>Concessions</span>
              </h2>
              <p className="text-gray-500 mt-3 max-w-xl mx-auto" style={{ fontFamily: "'Nunito', sans-serif" }}>
                From full catering to sweet treats and machine rentals — tap any item to see the full menu and pricing.
              </p>
            </motion.div>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => {
              const catColor = categoryColors[cat.id];
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105"
                  style={{
                    background: isActive ? catColor : "oklch(0.97 0.005 250)",
                    color: isActive ? "white" : "oklch(0.45 0.02 250)",
                    fontFamily: "'Nunito', sans-serif",
                    boxShadow: isActive ? `0 4px 12px ${catColor}50` : "none",
                  }}
                >
                  {cat.emoji} {cat.label}
                </button>
              );
            })}
          </div>

          {/* Item grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {items[activeCategory].map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.04, 0.15) }}
                  onClick={() => setSelected(item)}
                  className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-left bg-white border border-gray-100"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {/* Icon tile — large emoji centered, colored background */}
                  <div
                    className="relative h-32 flex flex-col items-center justify-center gap-1 transition-all duration-300"
                    style={{ background: `${color}14` }}
                  >
                    <span className="text-5xl group-hover:scale-110 transition-transform duration-300 block">{item.emoji}</span>
                    <div
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs font-bold px-3 py-1 rounded-full text-white"
                      style={{ background: color, fontFamily: "'Nunito', sans-serif" }}
                    >
                      View Details
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="font-bold text-sm text-gray-800 leading-tight" style={{ fontFamily: "'Fredoka One', cursive" }}>
                      {item.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5 line-clamp-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
                      {item.tagline}
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 text-center">
            <a
              href="tel:+19724394895"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{ background: color, fontFamily: "'Fredoka One', cursive" }}
            >
              <Phone size={18} />
              Ask About Catering — (972) 439-4895
            </a>
          </div>
        </div>
      </section>

      {/* Popup Flyer */}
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
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl overflow-hidden max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selected.flyerImage}
                  alt={selected.name}
                  className="w-full object-contain"
                  loading="lazy"
                />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6">
                <h3 className="font-bold mb-1 text-gray-800" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.3rem" }}>
                  {selected.emoji} {selected.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4" style={{ fontFamily: "'Nunito', sans-serif" }}>{selected.tagline}</p>

                <ul className="space-y-2 mb-6">
                  {selected.details.map((d, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600" style={{ fontFamily: "'Nunito', sans-serif" }}>
                      <span style={{ color: categoryColors[activeCategory], fontWeight: 700 }}>✓</span>
                      {d}
                    </li>
                  ))}
                </ul>

                <a
                  href="tel:+19724394895"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white transition-all hover:scale-105"
                  style={{ background: categoryColors[activeCategory], fontFamily: "'Fredoka One', cursive", fontSize: "1.05rem" }}
                >
                  <Phone size={18} />
                  Book This — (972) 439-4895
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
