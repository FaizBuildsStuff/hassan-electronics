"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Verified } from "lucide-react";

interface StoreProduct {
  id: number;
  image: string;
  price: string;
}

interface Store {
  id: number;
  name: string;
  slogan: string;
  logoText: string;
  products: StoreProduct[];
}

const storesData: Store[] = [
  {
    id: 1,
    name: "Nike Sae Mall",
    slogan: "Just do it bro!",
    logoText: "NS",
    products: [
      { id: 101, image: "/products/foryou/bag.png", price: "Rp650.000" },
      { id: 102, image: "/products/foryou/shoes1.png", price: "Rp270.000" },
      { id: 103, image: "/products/foryou/shorts.png", price: "Rp99.000" },
    ],
  },
  {
    id: 2,
    name: "Barudak Disaster Mall",
    slogan: "Unleash Your Fashion",
    logoText: "BD",
    products: [
      { id: 201, image: "/products/foryou/parka.png", price: "Rp324.000" },
      { id: 202, image: "/products/foryou/shoes2.png", price: "Rp199.000" },
      { id: 203, image: "/products/foryou/crewneck.png", price: "Rp120.000" },
    ],
  },
  {
    id: 3,
    name: "Galaxy Galleria Mall",
    slogan: "Be Extraordinary",
    logoText: "GG",
    products: [
      { id: 301, image: "/products/foryou/shirt.png", price: "Rp179.000" },
      { id: 302, image: "/products/foryou/shoes1.png", price: "Rp199.000" },
      { id: 303, image: "/products/foryou/jeans.png", price: "Rp253.000" },
    ],
  },
  {
    id: 4,
    name: "Aurora Well Mall",
    slogan: "Chic, Bold, Confident",
    logoText: "AW",
    products: [
      { id: 401, image: "/products/foryou/bag.png", price: "Rp250.000" },
      { id: 402, image: "/products/foryou/shorts.png", price: "Rp162.000" },
      { id: 403, image: "/products/foryou/parka.png", price: "Rp255.000" },
    ],
  },
];

export default function BestSellingStore() {
  return (
    <section className="bg-white py-20 sm:py-28 tracking-tight select-none border-t border-zinc-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Fully Modern, Centered & Designed Typography Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <div className="overflow-hidden py-1">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-black tracking-tight text-zinc-900 sm:text-5xl md:text-6xl uppercase"
            >
              Best Selling <span className="font-serif italic lowercase font-normal text-zinc-400 px-1">s</span>tore
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-4 text-xs sm:text-sm text-zinc-400 font-semibold tracking-widest uppercase max-w-md leading-relaxed"
          >
            — Flagship Spaces / Curated Collections —
          </motion.p>
        </div>

        {/* Layout Grid Section */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          
          {/* Left Block: Sleek, Flat Poster Feature Card with Full-Fit Image */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl bg-[#F9F9F9] overflow-hidden min-h-[460px] lg:min-h-full border border-zinc-100 transition-all duration-300 hover:bg-[#F3F3F3] hover:border-zinc-200">
            
            {/* Poster Header */}
            <div className="p-6 pb-0 flex justify-between items-center z-10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-zinc-200/40">
                Premium Space
              </span>
            </div>

            {/* Core Image Element */}
            <div className="relative flex-1 w-full min-h-[260px] overflow-hidden mt-2">
              <motion.img
                src="/products/foryou/shopping-bags.png"
                alt="BeliBeli Mall Showcase"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80";
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full object-cover pointer-events-none"
              />
            </div>

            {/* Poster Footer Text Context */}
            <div className="p-6 pt-4 flex flex-col text-left z-10 bg-gradient-to-t from-[#F9F9F9] via-[#F9F9F9]/90 to-transparent group-hover:from-[#F3F3F3]">
              <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">
                BeliBeli Mall
              </h3>
              <p className="mt-1 text-xs text-zinc-400 font-medium leading-relaxed max-w-[260px]">
                Shop, Explore, Delight and Experience Mall Magic!
              </p>
            </div>
          </div>

          {/* Right Block: Minimalist Boutique Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10">
            {storesData.map((store, storeIdx) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: storeIdx * 0.04 }}
                className="group flex flex-col justify-between bg-white border border-zinc-100 rounded-3xl p-5 hover:border-zinc-300 transition-all duration-300"
              >
                {/* Clean Store Metadata Header */}
                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-zinc-50 font-bold text-zinc-700 text-sm border border-zinc-200/50">
                    {store.logoText}
                    <div className="absolute -bottom-0.5 -right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-zinc-900 text-white shadow-sm ring-2 ring-white">
                      <Verified size={10} className="fill-white stroke-zinc-900" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-zinc-900 text-sm flex items-center gap-1 group-hover:text-zinc-600 transition-colors duration-200">
                      {store.name}
                      <ArrowUpRight size={13} className="text-zinc-300 group-hover:text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    </h3>
                    <p className="text-[11px] font-medium text-zinc-400 mt-0.5 truncate">{store.slogan}</p>
                  </div>
                </div>

                {/* Micro Minimal Image Previews */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {store.products.map((prod) => (
                    <div key={prod.id} className="flex flex-col gap-2">
                      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F6F6F6] flex items-center justify-center p-3 transition-colors duration-300 group-hover:bg-[#EFEFEF]">
                        <img
                          src={prod.image}
                          alt="Store item layout"
                          onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80";
                          }}
                          className="h-full w-full object-contain mix-blend-multiply pointer-events-none select-none"
                        />
                      </div>
                      <span className="text-[11px] font-bold text-zinc-800 text-center tracking-tight">
                        {prod.price}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}