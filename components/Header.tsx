"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  Zap, 
  Smartphone, 
  Search, 
  ChevronDown, 
  ShoppingBag, 
  Bell, 
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  History,
  Tag
} from "lucide-react";
import { useCart } from "@/app/context/CartContext";

// Typescript types definitions
interface SearchItem {
  id: number;
  title: string;
  category: string;
  slug: string;
  price: string;
  image: string;
}

const categories: string[] = [
  "All Category",
  "Smartphones",
  "Laptops",
  "Audio Gear",
  "Wearables",
  "Accessories"
];

// Search searchable database index matching your platform inventory data
const searchableMockDatabase: SearchItem[] = [
  { id: 1, title: "UrbanEdge Men's Jeans Collection", category: "Accessories", slug: "urbanedge-mens-jeans-collection", price: "Rp253.000", image: "/products/foryou/jeans.png" },
  { id: 2, title: "Essentials Men's Long-Sleeve Oxford Shirt", category: "Accessories", slug: "essentials-mens-long-sleeve-oxford-shirt", price: "Rp179.000", image: "/products/foryou/shirt.png" },
  { id: 3, title: "StyleHaven Men's Fashionable Brogues", category: "Accessories", slug: "stylehaven-mens-fashionable-brogues", price: "Rp199.000", image: "/products/foryou/shoes1.png" },
  { id: 4, title: "Essential Long-Sleeve Crewneck Shirt for Men", category: "Accessories", slug: "essential-long-sleeve-crewneck-shirt-for-men", price: "Rp120.000", image: "/products/foryou/crewneck.png" },
  { id: 5, title: "ClassicGent Men's Formal Shoes", category: "Accessories", slug: "classicgent-mens-formal-shoes", price: "Rp199.000", image: "/products/foryou/shoes2.png" },
  { id: 6, title: "UrbanFlex Men's Short Pants Collection", category: "Accessories", slug: "urbanflex-mens-short-pants-collection", price: "Rp162.000", image: "/products/foryou/shorts.png" },
  { id: 7, title: "ChicCarry - Elegant Women's Tote Collection", category: "Accessories", slug: "chiccarry-elegant-womens-tote-collection", price: "Rp650.000", image: "/products/foryou/bag.png" },
  { id: 8, title: "Sophisticated Women's Parka Line", category: "Accessories", slug: "sophisticated-womens-parka-line", price: "Rp324.000", image: "/products/foryou/parka.png" },
  { id: 9, title: "iPhone Flagship Space Pro Max", category: "Smartphones", slug: "urbanedge-mens-jeans-collection", price: "Rp14.999.000", image: "/products/iphone.png" },
  { id: 10, title: "Oppo Premium Line Series Neo", category: "Smartphones", slug: "essentials-mens-long-sleeve-oxford-shirt", price: "Rp8.499.000", image: "/products/oppo.png" },
  { id: 11, title: "Samsung Ultra Space Galaxy", category: "Smartphones", slug: "stylehaven-mens-fashionable-brogues", price: "Rp18.999.000", image: "/products/samsung.png" }
];

const trendingSearches: string[] = ["Polo Shirt", "Oxford Shirt", "Brogues Shoes", "Raw Denim Jeans"];

export default function Header() {
  const { cartCount } = useCart(); // Automatically captures state from context layer pipeline updates
  const [selectedCategory, setSelectedCategory] = useState<string>("All Category");
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState<boolean>(false);
  
  // Search state engine values
  const [searchQuery, setSearchQuery] = useState<string>(" ");
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const [searchResults, setSearchResults] = useState<SearchItem[]>([]);
  const [bagAnimationKey, setBagAnimationKey] = useState<number>(0);
  
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchContainerRef = useRef<HTMLDivElement>(null);

  // Trigger high-impact bounce layout sequence every time the cart items increment
  useEffect(() => {
    if (cartCount > 0) {
      setBagAnimationKey((prev) => prev + 1);
    }
  }, [cartCount]);

  // Filter computation logic handling real-time matches
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = searchableMockDatabase.filter((item) => {
      const matchesQuery = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All Category" || item.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });

    setSearchResults(filtered);
  }, [searchQuery, selectedCategory]);

  // Click outside listener block to auto-dismiss search dropdown panels cleanly
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  return (
    <header className="w-full bg-white border-b border-zinc-100 sticky top-0 z-50 select-none backdrop-blur-md bg-white/95">
      
      {/* =========================================================================
          1. TOP UTILITY BAR (Premium Desktop Navigation)
          ========================================================================= */}
      <div className="w-full bg-zinc-50 border-b border-zinc-100 text-xs text-zinc-500 py-2.5 hidden md:block">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          <a href="#" className="flex items-center gap-1.5 hover:text-zinc-900 transition-colors duration-200">
            <Smartphone size={13} />
            <span>Download Hassan Electronics App</span>
          </a>

          <div className="flex items-center gap-5 font-medium">
            <a href="#" className="hover:text-zinc-900 transition-colors duration-200">Mitra</a>
            <a href="#" className="hover:text-zinc-900 transition-colors duration-200">About us</a>
            <a href="#" className="hover:text-zinc-900 transition-colors duration-200">Care Support</a>
            <a href="#" className="hover:text-zinc-900 transition-colors duration-200">Promo</a>
            
            <span className="h-3 w-px bg-zinc-200" />
            
            <a href="#" className="font-bold text-zinc-900 hover:text-zinc-700 transition-colors duration-200">Sign Up</a>
            <span className="h-3 w-px bg-zinc-200" />
            <a href="#" className="font-bold text-zinc-900 hover:text-zinc-700 transition-colors duration-200">Login</a>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. MAIN NAVIGATION ROW
          ========================================================================= */}
      <div className="w-full bg-white py-3.5 sm:py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Logo Platform - Optimized for visual balance */}
    <Link href="/" className="flex items-center gap-2 shrink-0 group">
      <span className="text-lg font-black tracking-tighter text-zinc-950 uppercase hidden sm:block">
        Hassan<span className="text-zinc-400 font-light"> Electronics</span>
      </span>
    </Link>

          {/* DESKTOP SEARCH ENGINE */}
          <div 
            ref={searchContainerRef}
            className="flex-1 max-w-2xl relative hidden md:flex flex-col z-50"
          >
            <div className={`flex items-center h-11 border rounded-xl bg-zinc-50/50 transition-all duration-300 ${
              isSearchFocused ? "border-zinc-950 bg-white shadow-md ring-4 ring-zinc-950/5" : "border-zinc-200"
            }`}>
              
              {/* Category Dropdown Selector */}
              <div className="relative h-full shrink-0">
                <button 
                  onClick={() => setIsCatDropdownOpen(!isCatDropdownOpen)}
                  className="h-full px-4 flex items-center gap-2 text-xs font-bold text-zinc-600 border-r border-zinc-200/80 rounded-l-xl hover:bg-zinc-100/50 transition-all"
                >
                  <span>{selectedCategory}</span>
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isCatDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isCatDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-[calc(100%+6px)] left-0 min-w-[170px] bg-white border border-zinc-200/60 rounded-xl p-1.5 shadow-xl z-50 flex flex-col gap-0.5"
                    >
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setIsCatDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                            selectedCategory === cat ? "bg-zinc-900 text-white" : "text-zinc-600 hover:bg-zinc-50"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Text Input Block */}
              <div className="flex-1 h-full flex items-center px-4 gap-3">
                <Search size={16} className={`transition-colors ${isSearchFocused ? "text-zinc-900" : "text-zinc-400"}`} />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Search dynamic electronics or products here..."
                  className="w-full h-full text-sm font-semibold text-zinc-800 bg-transparent placeholder-zinc-400 focus:outline-none"
                />
                {searchQuery && (
                  <button onClick={clearSearch} className="text-zinc-400 hover:text-zinc-900 p-1 rounded-full hover:bg-zinc-100 transition-colors">
                    <X size={14} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            </div>

            {/* Smart Search Suggestion Flyout Dropdown Canvas */}
            <AnimatePresence>
              {isSearchFocused && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.99 }}
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white border border-zinc-200 rounded-2xl shadow-2xl shadow-zinc-950/10 p-4 max-h-[460px] overflow-y-auto no-scrollbar"
                >
                  {searchQuery.trim() === " " ? (
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2.5">
                          <TrendingUp size={12} />
                          <span>Trending Products Lookups</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {trendingSearches.map((term) => (
                            <button
                              key={term}
                              onClick={() => setSearchQuery(term)}
                              className="px-3 py-1.5 bg-zinc-50 border border-zinc-200/60 rounded-xl text-xs font-semibold text-zinc-600 hover:bg-zinc-900 hover:text-white hover:border-transparent transition-all"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-400">
                        <span className="flex items-center gap-1.5"><History size={12}/> Clear historical data sessions</span>
                        <span className="text-zinc-300">v2.4.0 active</span>
                      </div>
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="space-y-2">
                      <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 px-1 flex items-center gap-1">
                        <Tag size={11} />
                        <span>Matching Results ({searchResults.length})</span>
                      </div>
                      {searchResults.map((item) => (
                        <Link
                          key={item.id}
                          href={`/product/${item.slug}`}
                          onClick={() => setIsSearchFocused(false)}
                          className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100 group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="h-10 w-12 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center overflow-hidden p-1 shrink-0">
                              <img src={item.image} className="object-contain h-full mix-blend-multiply" alt={item.title} />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="text-sm font-semibold text-zinc-800 group-hover:text-zinc-950 truncate">{item.title}</span>
                              <span className="text-[11px] font-bold text-zinc-400 mt-0.5">{item.category}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 pl-4 shrink-0 font-bold text-sm text-zinc-900">
                            <span>{item.price}</span>
                            <ArrowRight size={14} className="text-zinc-300 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center flex flex-col items-center justify-center">
                      <Search size={24} className="text-zinc-300 mb-2 stroke-[1.5]" />
                      <p className="text-sm font-bold text-zinc-800">No products found</p>
                      <p className="text-xs text-zinc-400 font-medium mt-0.5">Check spelling parameters or shift active filter index tags.</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* =========================================================================
              INTERACTIVE ACTIONS UTILITY LOGS WITH MASSIVE IMPACT REALTIME BOUNCE
              ========================================================================= */}
          <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
            <button 
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className="flex h-10 w-10 md:hidden items-center justify-center rounded-xl text-zinc-700 bg-white border border-transparent hover:bg-zinc-50 active:scale-95 transition-all"
            >
              <Search size={19} strokeWidth={2.2} />
            </button>

            {/* Dynamic Link routing target referencing the context cart count state layout */}
            <Link href="/cart">
              <motion.button 
                key={bagAnimationKey}
                initial={cartCount > 0 ? { scale: 0.6, rotate: -25 } : false}
                animate={cartCount > 0 ? { 
                  scale: [1, 1.45, 0.9, 1.1, 1], 
                  rotate: [0, 15, -15, 5, 0] 
                } : false}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="relative flex h-11 w-11 items-center justify-center rounded-xl text-zinc-700 bg-white border border-transparent hover:border-zinc-200 hover:bg-zinc-50 transition-all duration-200 shadow-sm cursor-pointer"
              >
                <ShoppingBag size={18} strokeWidth={2.4} />
                
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 15 }}
                      className="absolute -top-1 -right-1 h-5 min-w-[20px] px-1.5 bg-zinc-950 text-white rounded-full flex items-center justify-center text-[10px] font-black tracking-tight border-2 border-white shadow-sm"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </Link>

            <button className="flex h-11 w-11 items-center justify-center rounded-xl text-zinc-700 bg-white border border-transparent hover:border-zinc-200 hover:bg-zinc-50 active:scale-95 transition-all duration-200 hidden sm:flex">
              <Bell size={18} strokeWidth={2.3} />
            </button>

            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex h-11 w-11 md:hidden items-center justify-center rounded-xl text-zinc-700 hover:bg-zinc-50 active:scale-95 transition-all"
            >
              <Menu size={20} strokeWidth={2.3} />
            </button>
          </div>

        </div>
      </div>

      {/* =========================================================================
          3. FULLY WORKING MOBILE OVERLAY EXPANDABLE SEARCH SHEET WINDOW
          ========================================================================= */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div 
            ref={mobileSearchContainerRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 bg-white border-b border-zinc-200 p-4 shadow-xl z-40 md:hidden flex flex-col gap-3"
          >
            <div className="h-11 border border-zinc-950 bg-white rounded-xl flex items-center px-3 gap-2.5 ring-4 ring-zinc-950/5">
              <Search size={16} className="text-zinc-900 shrink-0" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, styles, brands..." 
                className="w-full h-full text-xs font-bold bg-transparent focus:outline-none text-zinc-800 placeholder-zinc-400"
                autoFocus
              />
              {searchQuery && (
                <button onClick={clearSearch}>
                  <X size={14} className="text-zinc-400 stroke-[2.5]" />
                </button>
              )}
            </div>

            {/* Mobile Results Output Anchor Loop Box Container */}
            {searchQuery.trim() !== "" && (
              <div className="max-h-[280px] overflow-y-auto no-scrollbar pt-1 space-y-1">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <Link
                      key={item.id}
                      href={`/product/${item.slug}`}
                      onClick={() => {
                        setIsMobileSearchOpen(false);
                        clearSearch();
                      }}
                      className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 active:bg-zinc-100 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img src={item.image} className="h-8 w-8 object-contain mix-blend-multiply bg-white rounded-md p-0.5 border" alt="" />
                        <span className="text-xs font-semibold text-zinc-800 truncate">{item.title}</span>
                      </div>
                      <span className="text-xs font-black text-zinc-900 shrink-0 pl-2">{item.price}</span>
                    </Link>
                  ))
                ) : (
                  <p className="text-center text-xs font-semibold text-zinc-400 py-4">No matching boutique elements.</p>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          4. GLASSMORPHIC DRAWERS NAVIGATION OVERLAY MENU (SHADCN SIDE DRAWER STYLE)
          ========================================================================= */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-zinc-950/30 backdrop-blur-md z-50 md:hidden"
            />

            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[310px] bg-white shadow-2xl p-6 z-50 md:hidden flex flex-col justify-between border-l border-zinc-100"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-zinc-100">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
                      <Zap size={14} className="fill-white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter text-zinc-900 uppercase">
                      Hassan<span className="text-zinc-400 font-light lowercase">.</span>co
                    </span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-zinc-400 border border-zinc-100 bg-zinc-50 hover:bg-zinc-100 hover:text-zinc-900 transition-all"
                  >
                    <X size={16} strokeWidth={2.5} />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2 px-2">Navigation Links</span>
                  <a href="#" className="text-sm font-bold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 px-3 py-2.5 rounded-xl transition-all flex items-center justify-between group">Mitra</a>
                  <a href="#" className="text-sm font-bold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 px-3 py-2.5 rounded-xl transition-all flex items-center justify-between group">About us</a>
                  <a href="#" className="text-sm font-bold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 px-3 py-2.5 rounded-xl transition-all flex items-center justify-between group">Care Support</a>
                  <a href="#" className="text-sm font-bold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 px-3 py-2.5 rounded-xl transition-all flex items-center justify-between group">Promo</a>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-6 border-t border-zinc-100">
                <button className="w-full h-11 text-xs font-bold rounded-xl border border-zinc-200 text-zinc-800 bg-white hover:bg-zinc-50 active:scale-98 transition-all">Log In</button>
                <button className="w-full h-11 text-xs font-bold rounded-xl bg-zinc-950 text-white hover:bg-zinc-900 active:scale-98 transition-all shadow-lg shadow-zinc-950/10">Create Account</button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </header>
  );
}