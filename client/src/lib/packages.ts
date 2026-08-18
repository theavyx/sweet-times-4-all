// Sweet Times 4 All — Complete Packages & Services Data

export interface Package {
  id: string;
  name: string;
  emoji: string;
  price: number | string;
  priceLabel?: string;
  tagline: string;
  includes: string[];
  disclaimer?: string[];
  badge?: string;
  featured?: boolean;
  image: string;
  category: "seasonal" | "birthday" | "graduation" | "custom";
}

export interface Service {
  id: string;
  name: string;
  emoji: string;
  description: string;
  pricing: { label: string; price: number }[];
  image: string;
  category: string;
  requiresElectrical?: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  emoji: string;
  price: number;
  description: string;
  image: string;
}

export interface BudgetOption {
  id: string;
  name: string;
  emoji: string;
  price: number | string;
  description: string;
  image: string;
}


// ─── FEATURED PACKAGES ───────────────────────────────────────────────────────

export const packages: Package[] = [
  {
    id: "cinco-de-mayo",
    name: "Cinco de Mayo",
    emoji: "🇲🇽",
    price: 950,
    tagline: "Celebrate in style with authentic Mexican flair!",
    includes: [
      "Nacho Snack Bar (50 servings)",
      "Aguas Frescas (2 flavors)",
      "2 Hours Face Painting",
      "Live Music",
    ],
    disclaimer: ["Travel fee may apply", "Valid May 1st – May 10th"],
    badge: "Limited Time",
    featured: true,
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    category: "seasonal",
  },
  {
    id: "mothers-day-brunch",
    name: "Mother's Day Brunch",
    emoji: "🌸",
    price: 1100,
    tagline: "Treat mom to an unforgettable brunch experience!",
    includes: [
      "Mimosas (Orange + Cranberry, 2 per person)",
      "Mini Yogurt Parfait",
      "Quiche with Hash Potato Bites",
      "Mexican Coffee (FREE)",
    ],
    disclaimer: ["Valid through May 31st", "Travel fee may apply"],
    badge: "Mother's Day Special",
    featured: true,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    category: "seasonal",
  },
  {
    id: "i-love-u-mommy",
    name: '"I Love U Mommy"',
    emoji: "💕",
    price: 885,
    tagline: "A sweet celebration for the best mom in the world!",
    includes: [
      "Backdrop + Selfie Station",
      "Berry Punch (50 servings)",
      "2 Hours Balloon Twisting",
      "2 Hours Glitter Bar",
      "Cotton Candy Machine (1 flavor, 50 servings)",
    ],
    disclaimer: ["Valid through May 31st", "Travel fee may apply", "Chocolate Fountain available as upsell"],
    badge: "Mom's Favorite",
    featured: true,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    category: "seasonal",
  },
  {
    id: "graduation-pkg-1",
    name: "Graduation Package #1",
    emoji: "🎓",
    price: 985,
    tagline: "Celebrate their big achievement in style!",
    includes: [
      "360 Photo Booth (lights + props)",
      "School Spirit Glitter Bar",
      "Snack Cart",
    ],
    image: "https://images.unsplash.com/photo-1627556704302-624286467c65?w=800&q=80",
    category: "graduation",
  },
  {
    id: "graduation-pkg-2",
    name: "Graduation Package #2",
    emoji: "🎓",
    price: 1250,
    tagline: "The ultimate graduation celebration upgrade!",
    includes: [
      "360 Photo Booth (lights + props)",
      "Air Photo Booth (printed photos, 6–8 people)",
      "School Spirit Glitter Bar",
    ],
    badge: "Most Popular Grad",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    category: "graduation",
  },
  {
    id: "shine-and-twist",
    name: "Shine & Twist Party",
    emoji: "✨",
    price: 410,
    tagline: "Glitter, balloons, and smiles for 2 hours of fun!",
    includes: [
      "Glitter Tattoos",
      "Balloon Twisting",
      "2 Hours of Fun",
      "Up to 25 Kids",
    ],
    disclaimer: ["Birthday parties only", "Travel fee may apply"],
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    category: "birthday",
  },
  {
    id: "sweet-celebration",
    name: "Sweet Celebration",
    emoji: "🎉",
    price: 660,
    tagline: "Cotton candy art meets face painting magic!",
    includes: [
      "Cotton Candy Art (2 hrs)",
      "Face Painting (2 hrs)",
    ],
    disclaimer: ["Birthday parties only"],
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
    category: "birthday",
  },
  {
    id: "birthday-fun-2hr",
    name: "Birthday Fun (2 Hours)",
    emoji: "🎂",
    price: 425,
    tagline: "Face painting, balloons & games for 12–15 kids!",
    includes: [
      "Face Painting (1 hr)",
      "Balloon Twisting (simultaneous)",
      "1 Hour Games",
      "12–15 Kids",
      "2 Artists Included",
    ],
    disclaimer: ["Games depend on space & age", "Taxes & fees apply", "No changes once booked"],
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80",
    category: "birthday",
  },
  {
    id: "birthday-fun-3hr",
    name: "Birthday Fun (3 Hours)",
    emoji: "🎂",
    price: 599,
    tagline: "More time, more fun — perfect for 25–30 kids!",
    includes: [
      "Face Painting (2 hrs)",
      "Balloon Twisting",
      "1 Hour Games",
      "25–30 Kids",
      "2 Artists Included",
    ],
    disclaimer: ["Games depend on space & age", "Taxes & fees apply", "No changes once booked"],
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    category: "birthday",
  },
  {
    id: "character-celebration-2hr",
    name: "Character Celebration (2 Hours)",
    emoji: "🎭",
    price: 455,
    tagline: "Face painting, balloons & a surprise character visit!",
    includes: [
      "Face Painting (1 hr)",
      "Balloon Twisting",
      "Character Visit (1 hr)",
      "12–15 Kids",
      "2 Artists Included",
      "20 Minutes of Games",
    ],
    disclaimer: ["Taxes & fees apply", "No changes once booked"],
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    category: "birthday",
  },
  {
    id: "character-celebration-3hr",
    name: "Character Celebration (3 Hours)",
    emoji: "🎭",
    price: 650,
    tagline: "The full character experience for 25–30 kids!",
    includes: [
      "Face Painting (2 hrs)",
      "Balloon Twisting",
      "Character Visit (1 hr)",
      "25–30 Kids",
      "2 Artists Included",
      "20 Minutes of Games",
    ],
    disclaimer: ["Taxes & fees apply", "No changes once booked"],
    badge: "Fan Favorite",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    category: "birthday",
  },
];

// ─── CORE SERVICES (Build Your Party) ────────────────────────────────────────

export const services: Service[] = [
  {
    id: "face-painting",
    name: "Face Painting",
    emoji: "🎨",
    description: "Professional face painting with stunning designs for all ages.",
    pricing: [
      { label: "1 Hour", price: 150 },
      { label: "2 Hours", price: 270 },
      { label: "3 Hours", price: 400 },
    ],
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
    category: "art",
  },
  {
    id: "waterproof-face-painting",
    name: "Waterproof Face Painting",
    emoji: "💧",
    description: "Premium waterproof formula — perfect for pool parties and outdoor events!",
    pricing: [
      { label: "1 Hour", price: 165 },
      { label: "2 Hours", price: 300 },
      { label: "3 Hours", price: 450 },
    ],
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    category: "art",
  },
  {
    id: "airbrush-face-painting",
    name: "Airbrush Face Painting",
    emoji: "✨",
    description: "Water-resistant airbrush designs by an experienced artist.",
    pricing: [
      { label: "2 Hours", price: 300 },
      { label: "3 Hours", price: 425 },
      { label: "4 Hours", price: 550 },
    ],
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
    category: "art",
  },
  {
    id: "balloon-twisting",
    name: "Balloon Twisting",
    emoji: "🎈",
    description: "Amazing balloon animals and sculptures that kids will love!",
    pricing: [
      { label: "1 Hour", price: 150 },
      { label: "2 Hours", price: 270 },
      { label: "3 Hours", price: 400 },
    ],
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    category: "entertainment",
  },
  {
    id: "glitter-bar",
    name: "Glitter Bar",
    emoji: "💫",
    description: "Professional makeup artists using cosmetic-grade glitter for dazzling looks!",
    pricing: [
      { label: "2 Hours", price: 300 },
      { label: "3 Hours", price: 450 },
    ],
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
    category: "art",
  },
  {
    id: "cotton-candy-art",
    name: "Cotton Candy Art",
    emoji: "🍭",
    description: "15–20 creative cotton candy designs per hour — a true crowd pleaser!",
    pricing: [
      { label: "2 Hours", price: 430 },
    ],
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80",
    category: "food",
    requiresElectrical: true,
  },
];

// ─── ADD-ONS ─────────────────────────────────────────────────────────────────

export const addOns: AddOn[] = [
  {
    id: "karaoke-dj",
    name: "Professional Karaoke / DJ",
    emoji: "🎤",
    price: 375,
    description: "Get the party started with pro DJ or karaoke — 2 hour base service.",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
  },
  {
    id: "chocolate-fountain",
    name: "Chocolate Fountain",
    emoji: "🍫",
    price: 385,
    description: "Flowing chocolate fountain with dipping treats — pure indulgence!",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
  },
  {
    id: "game-organizer",
    name: "Game Organizer",
    emoji: "🎮",
    price: 185,
    description: "1 hour of organized party games — fun for all ages!",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
  },
  {
    id: "balloon-favors",
    name: "Balloon Favors",
    emoji: "🎁",
    price: 7,
    description: "Custom balloon characters (Ninja Turtle, Minion, Grinch & more) — $7 each!",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
  },
  {
    id: "balloon-a-la-cart",
    name: "Balloon A La Cart",
    emoji: "🎀",
    price: 0,
    description: "Custom balloon arrangements — minimum 20 balloons. Pickup or delivery available.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
  },
  {
    id: "360-photo-booth",
    name: "Photo Booths",
    emoji: "📸",
    price: 0,
    description: "360° video booth, open-air photo booth, and more — with lights and props. Ask for pricing!",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
];

// ─── BUDGET OPTIONS ───────────────────────────────────────────────────────────

export const budgetOptions: BudgetOption[] = [
  {
    id: "budget-face-painting",
    name: "Face Painting (Small Party)",
    emoji: "🎨",
    price: "From $85",
    description: "Affordable face painting for small gatherings. Perfect for intimate celebrations.",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
  },
  {
    id: "budget-balloon",
    name: "Balloon Twisting (Small Party)",
    emoji: "🎈",
    price: "From $85",
    description: "Budget-friendly balloon twisting for smaller groups.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
  },
  {
    id: "budget-combo",
    name: "Combo (Face Paint + Balloons)",
    emoji: "🎭",
    price: "From $150",
    description: "Face painting AND balloon twisting combo for small parties.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
  },
  {
    id: "popcorn-rental",
    name: "Popcorn Machine Rental",
    emoji: "🍿",
    price: "Ask for pricing",
    description: "Popcorn machine rental for 50 people. Free delivery & setup included!",
    image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=800&q=80",
  },
  {
    id: "cotton-candy-rental",
    name: "Cotton Candy Machine Rental",
    emoji: "🍭",
    price: "Ask for pricing",
    description: "Cotton candy machine rental with 50 servings and 1 flavor.",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80",
  },
  {
    id: "snow-cone-rental",
    name: "Snow Cone Machine Rental",
    emoji: "🧊",
    price: "Ask for pricing",
    description: "Snow cone machine rental for 50 people. Free delivery & setup!",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
  },
  {
    id: "character-rental",
    name: "Character Costume Rental",
    emoji: "🦸",
    price: "From $185",
    description: "Rent popular character costumes — Minion, Elmo, Peppa Pig, Paw Patrol & more!",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
  },
  {
    id: "margarita-machine",
    name: "Margarita Machine Rental",
    emoji: "🍹",
    price: "Ask for pricing",
    description: "Dual-flavor margarita machine rental for adult celebrations!",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80",
  },
];

// ─── FOOD MENU ITEMS ──────────────────────────────────────────────────────────

export const foodItems = [
  { name: "Aguas Frescas", price: 475, description: "100 servings, 4 flavors, attendant + cart setup", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80" },
  { name: "Nacho Bar", price: 12.50, description: "Per person — meat, cheese, sauces, toppings + 50 mini churros FREE", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&q=80" },
  { name: "Tacos Brunch", price: 12.50, description: "Per person — meat, sides, sauces + FREE Mexican coffee", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80" },
  { name: "Tacos To Go", price: 12.50, description: "Per person — customizable meat, sauces + 50 free mini churros", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80" },
  { name: "Sunday Ice Cream Bar", price: 350, description: "50 servings — vanilla ice cream, sauces, whipped cream + toppings", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80" },
  { name: "Snack Bar", price: 430, description: "2 hours — cart setup, servings, sauces, chips, candy + fruit", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" },
  { name: "Churros", price: 0, description: "12 mini homemade churros + 3 sauces + whipped cream + toppings", image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&q=80" },
  { name: "Mini Pancakes", price: 10.50, description: "Per person — 10 mini pancakes, bacon/sausage, fruit + FREE Mexican coffee", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&q=80" },
];
