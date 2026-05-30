"use client";

import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Zap, Heart } from "lucide-react";
import { motion, useMotionValue } from "framer-motion";

const products = [
  {
    id: 1,
    image: "/products/trending/product1.png",
    title: "iPhone 16 Pro Max",
    price: 999,
    oldPrice: 1299,
    sold: 8,
    total: 10,
  },
  {
    id: 2,
    image: "/products/trending/product1.png",
    title: "AirPods Pro",
    price: 249,
    oldPrice: 329,
    sold: 7,
    total: 10,
  },
  {
    id: 3,
    image: "/products/trending/product1.png",
    title: "MacBook Air M4",
    price: 1199,
    oldPrice: 1499,
    sold: 5,
    total: 10,
  },
  {
    id: 4,
    image: "/products/trending/product1.png",
    title: "Apple Watch Ultra",
    price: 699,
    oldPrice: 899,
    sold: 9,
    total: 10,
  },
  {
    id: 5,
    image: "/products/trending/product1.png",
    title: "PlayStation 5",
    price: 499,
    oldPrice: 699,
    sold: 6,
    total: 10,
  },
];

const Trending = () => {
  const [time, setTime] = useState({ hours: 8, minutes: 17, seconds: 56 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);
  const dragX = useMotionValue(0);

  // Countdown timer logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes = 59; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle manual navigation arrow clicks
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < products.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  // Touch-drag logic mapping for mobile/tablet carousel swiping
  const handleDragEnd = () => {
    const x = dragX.get();
    if (x < -50 && currentIndex < products.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (x > 50 && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <section className="bg-[#F5F5F5] py-12 overflow-hidden transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="mb-8 flex flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shrink-0 shadow-sm">
              <Zap size={16} className="fill-white" />
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 tracking-tight whitespace-nowrap">
              Flash Sale
            </h2>

            {/* Modern Circle Timer with Separators */}
            <div className="flex items-center gap-1 sm:gap-1.5 ml-1">
              {[time.hours, time.minutes, time.seconds].map((value, index) => (
                <React.Fragment key={index}>
                  <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-red-500 text-xs sm:text-sm font-bold text-white shadow-sm transition-transform duration-300">
                    {String(value).padStart(2, "0")}
                  </div>
                  {index < 2 && (
                    <span className="text-sm font-bold text-red-500 animate-pulse px-0.5">:</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-2 shrink-0">
            <button 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black text-black bg-white font-bold transition-all hover:bg-zinc-100 active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft size={18} strokeWidth={2.5} />
            </button>

            <button 
              onClick={handleNext}
              disabled={currentIndex === products.length - 1}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white transition-all hover:bg-zinc-800 active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-visible lg:overflow-hidden" ref={carouselRef}>
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            style={{ x: dragX }}
            animate={{
              x: typeof window !== "undefined" && window.innerWidth < 1024 
                ? `calc(-${currentIndex * 85}% - ${currentIndex * 16}px)` 
                : "0%"
            }}
            onDragEnd={handleDragEnd}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex lg:grid lg:grid-cols-5 gap-4 cursor-grab active:cursor-grabbing lg:cursor-default"
          >
            {products.map((product, index) => {
              const percentage = (product.sold / product.total) * 100;

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  whileHover={{ y: typeof window !== "undefined" && window.innerWidth >= 1024 ? -8 : 0 }}
                  className="w-[85%] sm:w-[45%] md:w-[31%] lg:w-full shrink-0 select-none overflow-hidden rounded-3xl border border-zinc-200 bg-white transition-all duration-300 hover:border-zinc-300 lg:hover:shadow-xl"
                >
                  {/* Card Media Wrapper */}
                  <div className="relative p-4 bg-[#f9f9f9]">
                    <button className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 hover:bg-black hover:text-white">
                      <Heart size={14} />
                    </button>

                    <motion.img
                      src={product.image}
                      alt={product.title}
                      onError={(e) => {
                        e.currentTarget.src = "/products/trending/product1.png";
                      }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="h-[160px] sm:h-[180px] w-full object-contain pointer-events-none"
                    />
                  </div>

                  {/* Card Data Content */}
                  <div className="px-4 pb-4 pt-4">
                    <h3 className="min-h-[44px] text-sm font-medium leading-5 text-zinc-800 line-clamp-2">
                      {product.title}
                    </h3>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xl font-bold text-zinc-900">
                        ${product.price}
                      </span>
                      <span className="text-xs text-red-400 line-through">
                        ${product.oldPrice}
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="h-[6px] overflow-hidden rounded-full bg-zinc-100">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1 }}
                          className="h-full rounded-full bg-black"
                        />
                      </div>

                      <div className="mt-2 flex justify-between text-[11px] text-zinc-500">
                        <span>
                          {product.sold}/{product.total} Sold
                        </span>
                        <span>{100 - percentage}% Left</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Trending;