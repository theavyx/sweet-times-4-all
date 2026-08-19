import { images, clientGallery } from "@/lib/images";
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
    image: images.food.nachoBar,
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
    image: images.packages.mothersDayBrunch,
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
    image: images.packages.iLoveUMommy,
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
    image: images.packages.graduationPkg1,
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
    image: images.packages.graduationPkg2,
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
    image: images.packages.shineAndTwist,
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
    image: images.packages.sweetCelebration,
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
    image: images.packages.birthdayFun,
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
    image: images.packages.birthdayFun,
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
    image: images.packages.characterCelebration,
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
    image: images.packages.characterCelebration,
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
    image: images.gallery.facePainting1,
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
    image: images.gallery.facePainting4,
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
    image: images.gallery.facePainting5,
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
    image: clientGallery.balloonTwisting[0],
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
    image: images.gallery.glitterBar1,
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
    image: clientGallery.cottonCandyArt[0],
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
    image: clientGallery.djKaraoke[0],
  },
  {
    id: "chocolate-fountain",
    name: "Chocolate Fountain",
    emoji: "🍫",
    price: 385,
    description: "Flowing chocolate fountain with dipping treats — pure indulgence!",
    image: images.food.sundayBar,
  },
  {
    id: "game-organizer",
    name: "Game Organizer",
    emoji: "🎮",
    price: 185,
    description: "1 hour of organized party games — fun for all ages!",
    image: images.misc.photoBoothService20,
  },
  {
    id: "balloon-favors",
    name: "Balloon Favors",
    emoji: "🎁",
    price: 7,
    description: "Custom balloon characters (Ninja Turtle, Minion, Grinch & more) — $7 each!",
    image: clientGallery.balloonTwisting[2],
  },
  {
    id: "balloon-a-la-cart",
    name: "Balloon A La Cart",
    emoji: "🎀",
    price: 0,
    description: "Custom balloon arrangements — minimum 20 balloons. Pickup or delivery available.",
    image: clientGallery.balloonTwisting[1],
  },
  {
    id: "360-photo-booth",
    name: "Photo Booths",
    emoji: "📸",
    price: 0,
    description: "360° video booth, open-air photo booth, and more — with lights and props. Ask for pricing!",
    image: images.misc.photoBoothService,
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
    image: images.gallery.facePainting2,
  },
  {
    id: "budget-balloon",
    name: "Balloon Twisting (Small Party)",
    emoji: "🎈",
    price: "From $85",
    description: "Budget-friendly balloon twisting for smaller groups.",
    image: clientGallery.balloonTwisting[3],
  },
  {
    id: "budget-combo",
    name: "Combo (Face Paint + Balloons)",
    emoji: "🎭",
    price: "From $150",
    description: "Face painting AND balloon twisting combo for small parties.",
    image: images.gallery.facePainting3,
  },
  {
    id: "popcorn-rental",
    name: "Popcorn Machine Rental",
    emoji: "🍿",
    price: "Ask for pricing",
    description: "Popcorn machine rental for 50 people. Free delivery & setup included!",
    image: images.budget.popcornRental,
  },
  {
    id: "cotton-candy-rental",
    name: "Cotton Candy Machine Rental",
    emoji: "🍭",
    price: "Ask for pricing",
    description: "Cotton candy machine rental with 50 servings and 1 flavor.",
    image: images.budget.cottonCandyRental,
  },
  {
    id: "snow-cone-rental",
    name: "Snow Cone Machine Rental",
    emoji: "🧊",
    price: "Ask for pricing",
    description: "Snow cone machine rental for 50 people. Free delivery & setup!",
    image: images.budget.snowConeRental,
  },
  {
    id: "character-rental",
    name: "Character Costume Rental",
    emoji: "🦸",
    price: "From $185",
    description: "Rent popular character costumes — Minion, Elmo, Peppa Pig, Paw Patrol & more!",
    image: images.addons.characterRentals,
  },
  {
    id: "margarita-machine",
    name: "Margarita Machine Rental",
    emoji: "🍹",
    price: "Ask for pricing",
    description: "Dual-flavor margarita machine rental for adult celebrations!",
    image: images.budget.margaritaMachine,
  },
];

// ─── FOOD MENU ITEMS ──────────────────────────────────────────────────────────

export const foodItems = [
  { name: "Aguas Frescas", price: 475, description: "100 servings, 4 flavors, attendant + cart setup", image: images.food.aguasFrescas },
  { name: "Nacho Bar", price: 12.50, description: "Per person — meat, cheese, sauces, toppings + 50 mini churros FREE", image: images.food.nachoBar },
  { name: "Tacos Brunch", price: 12.50, description: "Per person — meat, sides, sauces + FREE Mexican coffee", image: images.food.tacosBrunch },
  { name: "Tacos To Go", price: 12.50, description: "Per person — customizable meat, sauces + 50 free mini churros", image: images.food.tacosToGo },
  { name: "Sunday Ice Cream Bar", price: 350, description: "50 servings — vanilla ice cream, sauces, whipped cream + toppings", image: images.food.sundayBar },
  { name: "Snack Bar", price: 430, description: "2 hours — cart setup, servings, sauces, chips, candy + fruit", image: images.food.snackBar },
  { name: "Churros", price: 0, description: "12 mini homemade churros + 3 sauces + whipped cream + toppings", image: images.food.churros },
  { name: "Mini Pancakes", price: 10.50, description: "Per person — 10 mini pancakes, bacon/sausage, fruit + FREE Mexican coffee", image: images.food.miniPancakes },
];
