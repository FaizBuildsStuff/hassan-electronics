"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const phones = [
    "/products/iphone.png",
    "/products/oppo.png",
    "/products/samsung.png",
  ];

  // Heavy-coloring responsive theme properties mapping
  const sliderThemes = [
    { 
      tag1: "Pro Camera", 
      tag2: "Super Retina", 
      price: "$999",
      bgGradient: "from-blue-50/60 via-white to-white",
      glowColor: "bg-blue-200/50"
    },
    { 
      tag1: "120Hz Display", 
      tag2: "AI Charging", 
      price: "$699",
      bgGradient: "from-orange-50/60 via-white to-white",
      glowColor: "bg-orange-200/50"
    },
    { 
      tag1: "Space Zoom", 
      tag2: "Armor Alum.", 
      price: "$1,199",
      bgGradient: "from-purple-50/60 via-white to-white",
      glowColor: "bg-purple-200/50"
    },
  ];

  const titleRef = useRef(null);
  const productsRef = useRef(null);

  // Core Entrance Timelines and Independent Desktop Floating Layout Loops
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      }).from(
        productsRef.current,
        {
          x: 100,
          opacity: 0,
          duration: 1.3,
          ease: "power4.out",
        },
        "-=0.8"
      );

      // standard continuous background float cycles
      gsap.to(".phone-left", {
        y: -15,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut",
      });

      gsap.to(".phone-center", {
        y: 15,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "sine.inOut",
      });

      gsap.to(".phone-right", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 3.5,
        ease: "sine.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  // HEAVY GSAP TIMELINE TRIGGER: Intercepts active indices strictly on mobile viewports
  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    
    if (isMobile) {
      const ctx = gsap.context(() => {
        const mobileTimeline = gsap.timeline();
        
        // Complex structural pop transformation on target feature tags and active canvases
        mobileTimeline.fromTo(
          ".feature-tag, .mobile-price-card",
          { scale: 0.8, opacity: 0, y: 10 },
          { scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "back.out(1.7)" }
        );
        
        // hardware color overlay fade
        gsap.fromTo(
          ".mobile-bg-glow",
          { opacity: 0.2, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
        );
      });

      return () => ctx.revert();
    }
  }, [activeSlide]);

  // Global Slide Controller Loop Synchronization
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`relative overflow-hidden transition-all duration-1000 ease-in-out bg-gradient-to-b ${sliderThemes[activeSlide].bgGradient} pt-28 sm:pt-36 lg:pt-0`}>
      
      {/* Ambient Radial Color Canvas Blobs */}
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-blue-100/40 blur-[120px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-purple-100/40 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-[1600px] px-6 lg:px-20">
        <div className="grid min-h-[calc(100vh-100px)] lg:min-h-[750px] items-center gap-12 lg:grid-cols-2">
          
          {/* LEFT CONTENT COLUMN */}
          <div
            ref={titleRef}
            className="text-center lg:text-left order-2 lg:order-1 pb-12 lg:pb-0 z-10"
          >
            <span className="text-zinc-500 text-base sm:text-lg font-bold tracking-wider uppercase">
              # Big Tech Sale
            </span>

            <h1 className="mt-5 text-[2.75rem] font-black leading-[0.85] tracking-[-0.06em] text-zinc-900 sm:text-[4.5rem] lg:text-[6rem]">
              LIMITED TIME
              <br />
              <span className="bg-gradient-to-r from-zinc-950 via-zinc-700 to-zinc-400 bg-clip-text text-transparent">
                50% OFF SALE
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-400 font-medium lg:text-xl max-w-md mx-auto lg:mx-0">
              Upgrade your digital life with premium technology.
            </p>

            {/* Pagination Controls */}
            <div className="mt-10 flex justify-center gap-3 lg:justify-start">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all duration-500 ease-out ${
                    activeSlide === index
                      ? "w-10 bg-zinc-950"
                      : "w-2 bg-zinc-200 hover:bg-zinc-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT CANVAS GRAPHIC AREA */}
          <div
            ref={productsRef}
            className="relative flex h-[380px] sm:h-[550px] lg:h-[650px] items-center justify-center order-1 lg:order-2 mt-4 lg:mt-0"
          >
            {/* Dynamic Mobile Background Color Glow Engine */}
            <div className={`mobile-bg-glow absolute w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] lg:w-[500px] lg:h-[500px] rounded-full blur-[90px] lg:blur-[120px] transition-all duration-1000 ${sliderThemes[activeSlide].glowColor}`} />

            {/* Geometry Stage Rings */}
            <div className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[500px] lg:h-[500px] rounded-full border border-zinc-200/60 pointer-events-none" />
            <div className="absolute w-[360px] h-[360px] sm:w-[450px] sm:h-[450px] lg:w-[650px] lg:h-[650px] rounded-full border border-zinc-100 pointer-events-none" />

            {/* Left Dynamic Action Badge */}
            <div className="feature-tag absolute top-4 right-2 sm:top-10 sm:right-5 lg:right-16 z-50">
              <div className="rounded-2xl bg-white/95 backdrop-blur-xl px-4 py-2 sm:px-5 sm:py-3 shadow-xl shadow-zinc-950/5 border border-zinc-200/60">
                <p className="text-xs sm:text-sm font-bold text-zinc-800 uppercase tracking-wider">
                  {sliderThemes[activeSlide].tag1}
                </p>
              </div>
            </div>

            {/* Right Dynamic Action Badge */}
            <div className="feature-tag absolute bottom-12 left-2 sm:bottom-20 sm:left-0 lg:left-10 z-50">
              <div className="rounded-2xl bg-white/95 backdrop-blur-xl px-4 py-2 sm:px-5 sm:py-3 shadow-xl shadow-zinc-950/5 border border-zinc-200/60">
                <p className="text-xs sm:text-sm font-bold text-zinc-800 uppercase tracking-wider">
                  {sliderThemes[activeSlide].tag2}
                </p>
              </div>
            </div>

            {/* DYNAMIC SMARTPHONE DEVICE STACK DECK */}
            {/* Left Phone Asset */}
            <img
              src={phones[0]}
              alt="iPhone Canvas Link"
              className={`
                phone-left
                absolute
                left-0
                sm:left-[2%]
                top-1/2
                -translate-y-1/2
                object-contain
                transition-all
                duration-700
                ease-out
                cursor-pointer
                w-[125px]
                sm:w-[220px]
                lg:w-[300px]
                drop-shadow-[0_20px_40px_rgba(0,0,0,0.1)]
                lg:drop-shadow-[0_40px_60px_rgba(0,0,0,0.18)]
                ${
                  activeSlide === 0
                    ? "z-40 scale-110 rotate-[-12deg] opacity-100"
                    : "z-20 scale-[0.82] rotate-[-22deg] opacity-50 lg:opacity-75"
                }
              `}
            />

            {/* Center Main Feature Asset */}
            <div
              className={`
                phone-center
                relative
                z-30
                transition-all
                duration-700
                ease-out
                ${activeSlide === 1 ? "scale-105 lg:scale-110 z-40 opacity-100" : "scale-95 opacity-70 lg:opacity-100"}
              `}
            >
              <img
                src={phones[1]}
                alt="Oppo Canvas Link"
                className="
                  w-[155px]
                  sm:w-[280px]
                  lg:w-[400px]
                  object-contain
                  drop-shadow-[0_30px_50px_rgba(0,0,0,0.12)]
                  lg:drop-shadow-[0_60px_90px_rgba(0,0,0,0.22)]
                "
              />

              {/* High-End Clean Screen Lens Shine Effect */}
              <div className="absolute inset-0 overflow-hidden rounded-[30px] sm:rounded-[40px] pointer-events-none">
                <div className="absolute top-0 left-[-200%] h-full w-[40%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shine_4.5s_linear_infinite]" />
              </div>
            </div>

            {/* Right Phone Asset */}
            <img
              src={phones[2]}
              alt="Samsung Canvas Link"
              className={`
                phone-right
                absolute
                right-0
                sm:right-[2%]
                top-1/2
                -translate-y-1/2
                object-contain
                transition-all
                duration-700
                ease-out
                cursor-pointer
                w-[125px]
                sm:w-[220px]
                lg:w-[300px]
                drop-shadow-[0_20px_40px_rgba(0,0,0,0.1)]
                lg:drop-shadow-[0_40px_60px_rgba(0,0,0,0.18)]
                ${
                  activeSlide === 2
                    ? "z-40 scale-110 rotate-[12deg] opacity-100"
                    : "z-20 scale-[0.82] rotate-[22deg] opacity-50 lg:opacity-75"
                }
              `}
            />

            {/* Premium Mobile-Ready Price Tag Overlay */}
            <div className="mobile-price-card absolute bottom-2 right-2 sm:bottom-0 sm:right-8 lg:right-20 z-50">
              <div className="bg-zinc-950 text-white rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3.5 shadow-2xl shadow-zinc-950/20 border border-zinc-900 flex flex-col gap-0.5">
                <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-500">
                  Starts From
                </span>
                <span className="text-base sm:text-xl font-black tracking-tight text-white">
                  {sliderThemes[activeSlide].price}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;