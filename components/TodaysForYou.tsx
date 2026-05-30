"use client";

import React, { useState } from "react";
import Link from "next/link"; // Next.js semantic routing component
import { Star, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Explicit TypeScript Interface for Product Objects
interface Product {
  id: number;
  image: string;
  title: string;
  rating: number;
  sold: string;
  price: string;
  oldPrice: string | null;
  category: string;
  liked: boolean;
}

const categories: string[] = [
  "Best Seller",
  "Keep Stylish",
  "Special Discount",
  "Official Store",
  "Coveted Product",
];

const initialProducts: Product[] = [
  {
    id: 1,
    image: "/products/foryou/jeans.png",
    title: "UrbanEdge Men's Jeans Collection",
    rating: 4.9,
    sold: "10K+",
    price: "Rp253.000",
    oldPrice: "Rp370.000",
    category: "Best Seller",
    liked: false,
  },
  {
    id: 2,
    image: "/products/foryou/shirt.png",
    title: "Essentials Men's Long-Sleeve Oxford Shirt",
    rating: 4.9,
    sold: "10K+",
    price: "Rp179.000",
    oldPrice: null,
    category: "Best Seller",
    liked: false,
  },
  {
    id: 3,
    image: "/products/foryou/shoes1.png",
    title: "StyleHaven Men's Fashionable Brogues",
    rating: 4.9,
    sold: "8K+",
    price: "Rp199.000",
    oldPrice: "Rp325.000",
    category: "Keep Stylish",
    liked: true,
  },
  {
    id: 4,
    image: "/products/foryou/crewneck.png",
    title: "Essential Long-Sleeve Crewneck Shirt for Men",
    rating: 4.9,
    sold: "5K+",
    price: "Rp120.000",
    oldPrice: null,
    category: "Special Discount",
    liked: false,
  },
  {
    id: 5,
    image: "/products/foryou/shoes2.png",
    title: "ClassicGent Men's Formal Shoes",
    rating: 4.9,
    sold: "4K+",
    price: "Rp199.000",
    oldPrice: null,
    category: "Official Store",
    liked: false,
  },
  {
    id: 6,
    image: "/products/foryou/shorts.png",
    title: "UrbanFlex Men's Short Pants Collection",
    rating: 4.9,
    sold: "2K+",
    price: "Rp162.000",
    oldPrice: null,
    category: "Coveted Product",
    liked: true,
  },
  {
    id: 7,
    image: "/products/foryou/bag.png",
    title: "ChicCarry - Elegant Women's Tote Collection",
    rating: 4.9,
    sold: "500+",
    price: "Rp650.000",
    oldPrice: null,
    category: "Best Seller",
    liked: false,
  },
  {
    id: 8,
    image: "/products/foryou/parka.png",
    title: "Sophisticated Women's Parka Line",
    rating: 4.9,
    sold: "100+",
    price: "Rp324.000",
    oldPrice: "Rp550.000",
    category: "Keep Stylish",
    liked: false,
  },
];

const TodaysForYou: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("Best Seller");
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const toggleLike = (id: number): void => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, liked: !item.liked } : item
      )
    );
  };

  const filteredProducts = products.filter(
    (product) => product.category === activeCategory
  );

  // Modern string utility helper to auto-convert titles into clean URL paths dynamically
  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "") // Strip symbols
      .replace(/\s+/g, "-")         // Collapse whitespaces into single dashes
      .replace(/-+/g, "-");         // Deduplicate messy continuous trailing dividers
  };

  return (
    <section className="bg-white py-16 sm:py-24 tracking-tight select-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Modern & Minimalist Editorial Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-zinc-100 pb-6">
          <div className="overflow-hidden">
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl"
            >
              Todays For You!
            </motion.h2>
          </div>

          {/* High-End Horizontally Scrolling Filter Controls */}
          <div className="no-scrollbar -mx-4 flex overflow-x-auto px-4 pb-2 lg:mx-0 lg:px-0 lg:pb-0 gap-2.5 scroll-smooth">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-5 py-2.5 text-xs font-bold rounded-xl border transition-all duration-300 whitespace-nowrap active:scale-95 ${
                    isActive
                      ? "bg-[#18181b] border-transparent text-white shadow-md shadow-zinc-900/10"
                      : "bg-white border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-400"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePillBackdrop"
                      className="absolute inset-0 z-0 rounded-xl bg-[#18181b]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Minimalist Grid Engine */}
        <motion.div 
          layout
          className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => {
              // Convert title string to premium descriptive slug token pattern
              const productSlug = generateSlug(product.title);

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, filter: "blur(4px)", y: 24 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, filter: "blur(4px)", y: -12, scale: 0.96 }}
                  transition={{ 
                    duration: 0.5, 
                    ease: [0.16, 1, 0.3, 1],
                    delay: index * 0.04 
                  }}
                  whileHover={{ y: -6 }}
                  className="group flex flex-col overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white p-3 transition-all duration-300 hover:border-zinc-900 hover:shadow-2xl"
                >
                  {/* Full Cover Dynamic Image Showcase */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[#eef1f4] flex items-center justify-center p-0">
                    
                    {/* Smooth Heart Action Button */}
                    <button
                      onClick={() => toggleLike(product.id)}
                      className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-300 hover:bg-white active:scale-90"
                    >
                      <Heart
                        size={15}
                        strokeWidth={2.5}
                        className={`transition-all duration-300 ${
                          product.liked
                            ? "fill-red-500 stroke-red-500 scale-110"
                            : "text-zinc-400 group-hover:text-zinc-600"
                        }`}
                      />
                    </button>

                    {/* Updated with clean modern slug dynamic route path string instead of IDs */}
                    <Link href={`/product/${productSlug}`} className="w-full h-full block cursor-pointer">
                      <motion.img
                        src={product.image}
                        alt={product.title}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80";
                        }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full object-cover select-none pointer-events-none"
                      />
                    </Link>
                  </div>

                  {/* Refined Context Details Information */}
                  <div className="flex flex-col pt-4 pb-2 px-1.5">
                    {/* Updated title reference path linking directly to slug folder setup */}
                    <Link href={`/product/${productSlug}`} className="cursor-pointer block group-hover:text-zinc-950 transition-colors duration-200">
                      <h3 className="text-sm font-semibold tracking-tight text-zinc-800 line-clamp-2 min-h-[40px] leading-snug">
                        {product.title}
                      </h3>
                    </Link>

                    {/* Rating Label Indicator Group */}
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
                      <div className="flex items-center gap-0.5 text-zinc-800 font-bold">
                        <Star size={12} className="fill-amber-400 stroke-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{product.sold} Sold</span>
                    </div>

                    {/* Currency Presentation */}
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-base font-black text-zinc-900 tracking-tight">
                        {product.price}
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs font-semibold text-red-400 line-through">
                          {product.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
        
      </div>
    </section>
  );
};

export default TodaysForYou;