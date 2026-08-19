// Sweet Times 4 All — Navbar
// Neo-Carnival: clean logo (no white box), dropdown menus, Call Us + Subscribe CTAs

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown, Bell, Instagram } from "lucide-react";
import { toast } from "sonner";

const LOGO_URL = "/images/brand/logo_original.webp";

const navItems = [
  { label: "Home", href: "#home" },
  {
    label: "Services",
    href: "#services",
    dropdown: [
      { label: "Live Entertainment", href: "#entertainment" },
      { label: "Party Art & Activities", href: "#services" },
      { label: "Build Your Party", href: "#builder" },
      { label: "Packages", href: "#packages" },
    ],
  },
  { label: "Character Visits", href: "#characters" },
  {
    label: "Catering & More",
    href: "#catering",
    dropdown: [
      { label: "All Catering", href: "#catering" },
      { label: "Food", href: "#catering" },
      { label: "Concessions", href: "#catering" },
      { label: "Sweet Treats", href: "#catering" },
      { label: "Rentals", href: "#catering" },
    ],
  },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [email, setEmail] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    setActiveDropdown(null);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("You're subscribed! Check your email for a special discount 🎉");
    setEmail("");
    setSubscribeOpen(false);
  };

  const navBg = scrolled ? "bg-white/97 backdrop-blur-md shadow-lg" : "bg-transparent";
  const textColor = scrolled ? "oklch(0.18 0.02 250)" : "white";
  const textShadow = scrolled ? "none" : "0 1px 3px rgba(0,0,0,0.7)";

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-24" ref={dropdownRef}>
            {/* Logo — transparent, no box */}
            <button onClick={() => scrollTo("#home")} className="flex items-center">
              <img
                src={LOGO_URL}
                alt="Sweet Times 4 All"
                className="w-20 h-20 object-contain"
                style={{ background: "transparent" }}
              />
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div key={item.href} className="relative">
                  {item.dropdown ? (
                    <>
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                        className="flex items-center gap-1 px-3 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
                        style={{ color: textColor, textShadow, fontFamily: "'Nunito', sans-serif" }}
                      >
                        {item.label}
                        <ChevronDown size={14} className={`transition-transform ${activeDropdown === item.label ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === item.label && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15 }}
                            className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden min-w-[160px] z-50"
                          >
                            {item.dropdown.map((sub) => (
                              <button
                                key={sub.href}
                                onClick={() => scrollTo(sub.href)}
                                className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-yellow-50 hover:text-yellow-700 transition-colors"
                                style={{ fontFamily: "'Nunito', sans-serif" }}
                              >
                                {sub.label}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <button
                      onClick={() => scrollTo(item.href)}
                      className="px-3 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
                      style={{ color: textColor, textShadow, fontFamily: "'Nunito', sans-serif" }}
                    >
                      {item.label}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Right CTAs */}
            <div className="flex items-center gap-2">
              {/* Instagram icon link */}
              <a
                href="https://instagram.com/sweetimes4all"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 hover:scale-110"
                aria-label="Follow us on Instagram"
                style={{
                  background: scrolled
                    ? "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)"
                    : "rgba(255,255,255,0.2)",
                  color: "white",
                  border: scrolled ? "none" : "1.5px solid rgba(255,255,255,0.6)",
                }}
              >
                <Instagram size={16} />
              </a>

              {/* Subscribe */}
              <button
                onClick={() => setSubscribeOpen(!subscribeOpen)}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105 border-2"
                style={{
                  borderColor: scrolled ? "oklch(0.72 0.12 210)" : "white",
                  color: scrolled ? "oklch(0.72 0.12 210)" : "white",
                  background: "transparent",
                  fontFamily: "'Fredoka One', cursive",
                  textShadow,
                }}
              >
                <Bell size={14} />
                Subscribe
              </button>
              {/* Call Us */}
              <a
                href="tel:+19724394895"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105"
                style={{
                  background: "oklch(0.72 0.22 340)",
                  color: "white",
                  fontFamily: "'Fredoka One', cursive",
                  boxShadow: "0 4px 12px oklch(0.72 0.22 340 / 0.4)",
                }}
              >
                <Phone size={14} />
                (972) 439-4895
              </a>
              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-full"
                style={{ color: scrolled ? "oklch(0.18 0.02 250)" : "white" }}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Subscribe dropdown panel */}
        <AnimatePresence>
          {subscribeOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-4 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 w-80 z-50"
            >
              <h3 className="font-bold text-gray-800 mb-1" style={{ fontFamily: "'Fredoka One', cursive", fontSize: "1.1rem" }}>
                Get a Special Discount! 🎉
              </h3>
              <p className="text-sm text-gray-500 mb-3" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Subscribe and receive an exclusive discount offer straight to your inbox.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl font-bold text-white text-sm transition-all hover:scale-105"
                  style={{ background: "oklch(0.72 0.22 340)", fontFamily: "'Fredoka One', cursive" }}
                >
                  Subscribe & Get Discount
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-0 right-0 z-40 bg-white shadow-xl border-b-4"
            style={{ borderColor: "oklch(0.82 0.18 85)" }}
          >
            <div className="px-4 py-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
              {navItems.map((item) => (
                <div key={item.href}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="w-full text-left px-4 py-3 rounded-xl font-semibold text-gray-700 hover:bg-yellow-50 hover:text-yellow-700 transition-colors"
                    style={{ fontFamily: "'Nunito', sans-serif" }}
                  >
                    {item.label}
                  </button>
                  {item.dropdown && (
                    <div className="ml-4 flex flex-col gap-0.5">
                      {item.dropdown.map((sub) => (
                        <button
                          key={sub.href}
                          onClick={() => scrollTo(sub.href)}
                          className="w-full text-left px-4 py-2 rounded-xl text-sm text-gray-500 hover:bg-yellow-50 hover:text-yellow-600 transition-colors"
                          style={{ fontFamily: "'Nunito', sans-serif" }}
                        >
                          — {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => { setMobileOpen(false); setSubscribeOpen(true); }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-bold border-2 transition-all"
                  style={{ borderColor: "oklch(0.72 0.12 210)", color: "oklch(0.72 0.12 210)", fontFamily: "'Fredoka One', cursive" }}
                >
                  <Bell size={16} />
                  Subscribe
                </button>
                <a
                  href="tel:+19724394895"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-bold text-white"
                  style={{ background: "oklch(0.72 0.22 340)", fontFamily: "'Fredoka One', cursive" }}
                >
                  <Phone size={16} />
                  Call Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
