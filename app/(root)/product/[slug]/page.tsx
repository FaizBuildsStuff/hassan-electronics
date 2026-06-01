"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  Star, Heart, ShoppingBag, ArrowLeft, ShieldCheck, Truck, Check, 
  Share2, X, MessageSquare, Store, Flag, ThumbsUp, ThumbsDown, 
  ChevronLeft, ChevronRight, Plus, Info 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/app/context/CartContext";

interface ProductDetails {
  slug: string; 
  image: string;
  title: string;
  rating: number;
  reviewsCount: number;
  sold: string;
  price: string;
  priceNum: number;
  oldPrice: string | null;
  description?: string | null;
  specs?: { label: string; value: string }[];
  sizes?: string[];
  thumbnails?: string[];
}

const mockProductsDatabase: ProductDetails[] = [
  {
    slug: "urbanedge-mens-jeans-collection",
    image: "/products/press.PNG",
    title: "This Ben Hogan Men's Solid Ottoman Golf Polo Shirt",
    rating: 4.8,
    reviewsCount: 125,
    sold: "10K+",
    price: "Rp187.500",
    priceNum: 187500, // Correctly added
    oldPrice: "Rp350.000",
    description: "This Ben Hogan Men's Solid Ottoman Golf Polo Shirt makes for versatile casual wear or golf apparel. Built-in moisture wicking and sun protection keep you feeling dry while blocking out harmful UV rays. Durable textured Ottoman fabric and a ribbed collar with three-button placket give it classic polo style. The solid color makes this golf top easy to pair up with any pants or shorts for style that looks great both on and off the course.",
    specs: [
      { label: "Package Dimensions", value: "27.3 x 24.8 x 4.9 cm; 160 g" },
      { label: "Specification", value: "Moisture Wicking, Stretchy, SPF/UV Protection, Easy Care" },
      { label: "Date First Available", value: "August 08, 2023" },
      { label: "Department", value: "Mens" }
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    thumbnails: [
      "/products/press.PNG",
      "/products/iphone.png",
      "/products/macbookair.PNG",
      "/products/speaker.PNG"
    ]
  },
  {
    slug: "essentials-mens-long-sleeve-oxford-shirt",
    image: "/products/iphone.png",
    title: "Essentials Men's Long-Sleeve Oxford Shirt",
    rating: 4.9,
    reviewsCount: 98,
    sold: "8K+",
    price: "Rp179.000",
    priceNum: 179000, // FIXED: Added missing priceNum required by interface
    oldPrice: null,
    description: "Breathable crisp woven organic cotton structure designed for clean look transitions between professional and casual environments.",
    specs: [
      { label: "Specification", value: "High-Thread Count Premium Weave, Adjustable Cuffs" },
      { label: "Department", value: "Mens" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    thumbnails: [
      "/products/iphone.png",
      "/products/iphone16.PNG",
      "/products/macbookair.PNG",
      "/products/speaker.PNG"
    ] // FIXED: Maintained 4 thumbnail indicators to prevent broken responsive layout tracks
  }
];

const bestSellers = [
  { id: 1, title: "UrbanEdge Men's Jeans Collection", price: "Rp253.000", oldPrice: "Rp370.000", rating: 4.9, sold: "10K+", image: "/products/press.PNG" },
  { id: 2, title: "SIMANLAN Men's Slip on Shoes Cloth Shoes Dec...", price: "Rp179.000", oldPrice: "Rp220.000", rating: 4.8, sold: "10K+", image: "/products/iphone.png" },
  { id: 3, title: "Malosce Adult Male Distressed Cap Men Co...", price: "Rp125.000", oldPrice: "Rp190.000", rating: 4.9, sold: "5K+", image: "/products/macbookair.PNG" },
  { id: 4, title: "SCODI Mens Flannel Hoodie Shirts Long Slee...", price: "Rp325.000", oldPrice: null, rating: 4.7, sold: "6K+", image: "/products/speaker.PNG" }
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  
  const rawSlug = params?.slug as string | undefined;
  const productSlug = typeof rawSlug === "string" ? rawSlug.toLowerCase().trim() : "";
  const foundProduct = mockProductsDatabase.find((item) => item.slug.toLowerCase().trim() === productSlug);
  const product = foundProduct || mockProductsDatabase[0];

  // normalize image thumbnails so we always render available images
  const thumbnails = (product.thumbnails && product.thumbnails.length > 0)
    ? product.thumbnails
    : product.image
      ? [product.image]
      : [];

  const initialActive = thumbnails.length > 0 ? thumbnails[0] : (product.image || "");

  const [activeImg, setActiveImg] = useState<string>(initialActive);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes && product.sizes.length > 0 ? product.sizes[0] : "M");
  const [activeTab, setActiveTab] = useState<string>("Description");
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [addedBag, setAddedBag] = useState<boolean>(false);

  // Animation vector path coordinates references
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [animationCoords, setAnimationCoords] = useState<{ startX: number; startY: number; endX: number; endY: number }>({ startX: 0, startY: 0, endX: 0, endY: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (product) {
      setActiveImg(thumbnails.length ? thumbnails[0] : (product.image || ""));
    }
  }, [product]);

  const handleBagAnimationPipeline = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isAnimating) return;

    // Capture precise window metrics for the start position (Add to Bag Button)
    const buttonRect = buttonRef.current?.getBoundingClientRect();
    const startX = buttonRect ? buttonRect.left + buttonRect.width / 2 : e.clientX;
    const startY = buttonRect ? buttonRect.top + buttonRect.height / 2 : e.clientY;

    // Approximate landing targets coordinate matrix toward top navigation shopping bags
    const endX = window.innerWidth > 768 ? window.innerWidth - 240 : window.innerWidth - 120;
    const endY = 40; 

    setAnimationCoords({ startX, startY, endX, endY });
    setIsAnimating(true);
    setAddedBag(true);

    // Push structured items straight to global state processing streams
    addToCart({
      id: Math.floor(Math.random() * 10000), // Runtime random entity key generation fallback
      slug: product.slug,
      title: product.title,
      price: product.price,
      priceNum: product.priceNum,
      image: product.image,
      size: selectedSize,
      quantity: 1,
      merchantName: "Borobudur Disaster Mall"
    });

    setTimeout(() => {
      setIsAnimating(false);
    }, 900);

    setTimeout(() => {
      setAddedBag(false);
    }, 3000);
  };

  return (
    <main className="bg-[#f8f9fa] min-h-screen text-zinc-800 antialiased tracking-tight select-none pb-24 font-sans relative overflow-x-hidden">
      
      {/* =========================================================================
          DYNAMIC FLYING CLONE VECTOR CANVAS
          ========================================================================= */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            initial={{ 
              position: "fixed",
              left: animationCoords.startX - 24,
              top: animationCoords.startY - 24,
              width: 48,
              height: 48,
              opacity: 1,
              scale: 1,
              zIndex: 9999,
              pointerEvents: "none"
            }}
            animate={{ 
              left: [animationCoords.startX - 24, animationCoords.startX + 60, animationCoords.endX],
              top: [animationCoords.startY - 24, animationCoords.startY - 180, animationCoords.endY],
              opacity: [1, 0.9, 0.1],
              scale: [1, 1.2, 0.15],
              rotate: [0, 180, 360]
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.85,
              ease: [0.25, 1, 0.5, 1]
            }}
            className="rounded-full bg-white shadow-xl border border-zinc-200 p-1 flex items-center justify-center overflow-hidden"
          >
            <img src={activeImg || product.image} className="object-contain h-full w-full mix-blend-multiply" alt="" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Tiny Breadcrumb Navigation */}
      <div className="bg-white border-b border-zinc-100 py-3 text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 font-medium">
          <button onClick={() => router.push("/")} className="hover:text-zinc-900 transition-colors">Home</button>
          <span>/</span>
          <span className="hover:text-zinc-900 transition-colors">Product</span>
          <span>/</span>
          <span className="text-zinc-600 font-semibold truncate max-w-xs">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-6 space-y-6">
        
        {/* SECTION 1: CORE PRODUCT INFORMATION & MEDIA STAGE */}
        <div className="bg-white rounded-2xl border border-zinc-200/80 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT MULTI-IMAGE COLUMN COMPONENT */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4">
            <div className="col-span-2 flex flex-col gap-2.5">
              {thumbnails.map((thumb, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImg(thumb)}
                  className={`aspect-square rounded-xl overflow-hidden border bg-zinc-50 flex items-center justify-center p-1 transition-all ${
                    activeImg === thumb ? "border-zinc-900 ring-1 ring-zinc-950 shadow-sm" : "border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  <img src={thumb} alt="thumb" className="object-contain h-full w-full mix-blend-multiply" />
                </button>
              ))}
            </div>

            <div className="col-span-10 relative aspect-[4/3] rounded-2xl bg-[#edf0f3] border border-zinc-200/40 overflow-hidden flex items-center justify-center p-8 shadow-inner group">
              <img src={activeImg} alt="main view" className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold text-zinc-500 shadow-sm">
                {thumbnails.length ? `${thumbnails.indexOf(activeImg) + 1}/${thumbnails.length}` : "0/0"}
              </div>
            </div>

            {/* Merchant Identity Module */}
            <div className="col-span-12 mt-4 bg-zinc-50/60 rounded-xl p-4 border border-zinc-200/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-zinc-900 flex items-center justify-center text-white font-bold text-sm">
                  <Store size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-bold text-zinc-900">Borobudur Disaster Mall</h4>
                    <span className="text-[10px] bg-blue-500 text-white px-1.5 py-0.5 rounded-md font-black uppercase tracking-wider">Online</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-semibold mt-0.5">Rating Store : 98% | Location : Tulungagung</p>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none px-4 h-9 rounded-xl border border-zinc-200 bg-white text-xs font-bold hover:bg-zinc-50 transition">Follow</button>
                <button className="flex-1 sm:flex-none px-4 h-9 rounded-xl border border-zinc-200 bg-white text-xs font-bold hover:bg-zinc-50 transition">Visit Store</button>
              </div>
            </div>
          </div>

          {/* RIGHT EDITORIAL CONTROL MODULE */}
          <div className="lg:col-span-5 flex flex-col pt-1">
            <h1 className="text-xl sm:text-2xl font-black text-zinc-900 leading-tight tracking-tight">
              {product.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs font-bold text-zinc-500">
              <span className="text-zinc-900 font-extrabold">{product.sold} Sold</span>
              <span className="text-zinc-300">•</span>
              <div className="flex items-center gap-0.5 text-zinc-900">
                <Star size={13} className="fill-amber-400 stroke-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-zinc-300">•</span>
              <span className="text-blue-600 hover:underline cursor-pointer">{product.reviewsCount} Reviews</span>
            </div>

            <div className="mt-5 bg-zinc-50/50 rounded-2xl p-4 border border-zinc-100 flex flex-col gap-1">
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">{product.price}</h2>
              {product.oldPrice && (
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-bold text-zinc-400 line-through">{product.oldPrice}</span>
                  <span className="text-xs font-black text-emerald-500">25% off</span>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Select Color</span>
              <div className="flex gap-2">
                <button className="h-11 w-14 rounded-xl border-2 border-zinc-900 p-1 bg-zinc-50"><img src={product.image} className="h-full w-full object-contain mix-blend-multiply"/></button>
                <button className="h-11 w-14 rounded-xl border border-zinc-200 p-1 bg-zinc-50 opacity-60 hover:opacity-100"><img src="/products/foryou/shirt.png" className="h-full w-full object-contain mix-blend-multiply"/></button>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-zinc-400 uppercase tracking-widest">Select Size</span>
                <span className="text-zinc-500 hover:underline cursor-pointer">Size Guide</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-1">
                {product.sizes && product.sizes.length > 0 ? (
                  product.sizes.map((size) => {
                    const isChosen = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-9 min-w-[44px] rounded-xl text-xs font-bold border transition-all ${
                          isChosen 
                            ? "bg-zinc-950 border-transparent text-white shadow-md shadow-zinc-950/20"
                            : "bg-white border-zinc-200 text-zinc-500 hover:border-zinc-400"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })
                ) : (
                  <div className="text-xs text-zinc-500 font-medium">No sizes available.</div>
                )}
              </div>
            </div>

            {/* PURCHASING PANEL WITH INTEGRATED ADD TO BAG FLYING PIPELINE TRIGGER */}
            <div className="mt-6 flex flex-col gap-2.5 pt-4 border-t border-zinc-100">
              <button className="w-full h-11 bg-[#1e293b] hover:bg-[#0f172a] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-99">
                Buy this Item
              </button>
              
              <button 
                ref={buttonRef}
                onClick={handleBagAnimationPipeline}
                disabled={isAnimating}
                className="w-full h-11 bg-white border border-zinc-300 text-zinc-900 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-zinc-50 transition relative overflow-hidden active:scale-99 flex items-center justify-center gap-2"
              >
                <AnimatePresence mode="wait">
                  {addedBag ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      className="flex items-center gap-1.5 text-emerald-600 font-black"
                    >
                      <Check size={14} className="stroke-[3] animate-bounce" />
                      <span>Added To Bag</span>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="default"
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      className="flex items-center gap-2 text-zinc-900"
                    >
                      <ShoppingBag size={14}/>
                      <span>Add to Bag</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 text-[11px] font-bold text-zinc-500 border-t border-zinc-100 pt-3">
              <button className="flex items-center justify-center gap-1.5 h-8 rounded-lg hover:bg-zinc-50 transition"><MessageSquare size={13}/> Chat</button>
              <button onClick={() => setIsLiked(!isLiked)} className="flex items-center justify-center gap-1.5 h-8 rounded-lg hover:bg-zinc-50 transition">
                <Heart size={13} className={isLiked ? "fill-red-500 stroke-red-500" : ""}/> Wishlist
              </button>
              <button className="flex items-center justify-center gap-1.5 h-8 rounded-lg hover:bg-zinc-50 transition"><Share2 size={13}/> Share</button>
            </div>
          </div>
        </div>

        {/* SECTION 2: TABBED TECHNICAL DATA OVERVIEW PANEL */}
        <div className="bg-white rounded-2xl border border-zinc-200/80 p-6 space-y-6">
          <div className="flex gap-2 border-b border-zinc-100 pb-3 overflow-x-auto no-scrollbar">
            {["Description", "Styling Ideas", "Review", "Best Seller"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                  activeTab === tab ? "bg-zinc-900 border-transparent text-white" : "bg-white border-zinc-200 text-zinc-400 hover:text-zinc-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-black text-zinc-900 mb-2">Product Details</h3>
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed font-medium">{product.description ? product.description : "No info available for this product."}</p>

            <div className="mt-6 border-t border-zinc-100 pt-4 flex flex-col gap-2.5 max-w-xl">
              {product.specs && product.specs.length > 0 ? (
                product.specs.map((spec, idx) => (
                  <div key={idx} className="grid grid-cols-4 text-xs font-medium">
                    <span className="text-zinc-400 col-span-1">{spec.label}</span>
                    <span className="text-zinc-800 font-bold col-span-3">: {spec.value}</span>
                  </div>
                ))
              ) : (
                <div className="text-xs text-zinc-500 font-medium">No technical info available.</div>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 3: STYLING IDEAS BUNDLE ROW */}
        <div className="bg-[#f1f5f9]/50 rounded-2xl border border-zinc-200 p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-black text-zinc-900 tracking-tight">Styling ideas</h3>
            <span className="text-xs font-bold text-zinc-400 hover:underline cursor-pointer">See more</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-9 flex flex-wrap items-center gap-4">
              <div className="bg-white rounded-xl p-3 border border-zinc-200/60 aspect-square w-24 flex items-center justify-center shadow-sm">
                <img src={product.image} className="object-contain max-h-full mix-blend-multiply"/>
              </div>

              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-white shadow-sm shrink-0">
                <Plus size={14} />
              </div>

              {[
                { title: "Goage Shorts and Big Men's 100% Cotton F...", price: "Rp220.000", img: "/products/press.PNG" },
                { title: "Men's Easy Reader Date Black/Silver/W...", price: "Rp450.000", img: "/products/macbookair.PNG" },
                { title: "Sport Running Shoes for Men Mesh Breath...", price: "Rp330.000", img: "/products/iphone.png" }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-3 border border-zinc-200/60 flex items-center gap-3 max-w-xs shadow-sm flex-1 min-w-[200px]">
                  <div className="h-12 w-12 rounded-lg bg-zinc-50 flex items-center justify-center shrink-0 border border-zinc-100 p-1">
                    <img src={item.img} className="object-contain h-full mix-blend-multiply" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h4 className="text-[11px] font-bold text-zinc-700 truncate">{item.title}</h4>
                    <span className="text-xs font-black text-zinc-900 mt-0.5">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-zinc-200 pt-4 lg:pt-0 lg:pl-6 flex flex-col gap-1 justify-center">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Total Package Price</span>
              <h4 className="text-base font-black text-zinc-900">Rp1.187.500</h4>
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md self-start mt-0.5">Save Rp607.500</span>
              <button className="w-full mt-3 h-9 bg-zinc-950 text-white text-xs font-bold rounded-xl shadow hover:bg-zinc-800 transition">Add To Bag</button>
            </div>
          </div>
        </div>

        {/* SECTION 4: CUSTOMER REVIEWS ANALYSIS MATRIX CHART */}
        <div className="bg-white rounded-2xl border border-zinc-200/80 p-6 space-y-6">
          <h3 className="text-sm font-black text-zinc-900 tracking-tight">Customer Reviews</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-zinc-100 pb-6">
            <div className="md:col-span-3 text-center flex flex-col items-center justify-center border-r border-zinc-100/80 pr-0 md:pr-4">
              <div className="h-16 w-16 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center text-2xl font-black text-zinc-900 shadow-inner">
                4.8
              </div>
              <div className="flex items-center gap-0.5 mt-2.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-amber-400 stroke-amber-400"/>)}
              </div>
              <p className="text-xs text-zinc-500 font-bold mt-1.5">95% of buyers are satisfied</p>
            </div>

            <div className="md:col-span-5 flex flex-col gap-1.5 px-0 md:px-4">
              {[
                { stars: 5, count: 158 },
                { stars: 4, count: 33 },
                { stars: 3, count: 9 },
                { stars: 2, count: 10 },
                { stars: 1, count: 2 }
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs font-bold text-zinc-400">
                  <span className="w-2">{row.stars}</span>
                  <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                    <div style={{ width: `${(row.count / 212) * 100}%` }} className="h-full bg-zinc-900 rounded-full"/>
                  </div>
                  <span className="w-6 text-right text-zinc-700">{row.count}</span>
                </div>
              ))}
            </div>

            <div className="md:col-span-4 flex flex-wrap gap-1.5 text-[10px] font-bold text-zinc-600">
              {["All (212)", "Pro Reviews (10)", "Fast Shipping (42)", "5 Stars (158)", "4 Stars (33)", "3 Stars (9)","2 Stars (10)", "1 Stars (2)", "Good Quality (121)"].map((tag, i) => (
                <span key={i} className={`px-2.5 py-1 rounded-lg border ${i === 0 ? "bg-zinc-900 border-transparent text-white" : "bg-white border-zinc-200"}`}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {[
              { author: "His favorite shirts!", body: "This shirt is excellent for routine workspace wear and casual days. Crisp profile setup.", date: "08 August 2023", likes: 22 },
              { author: "Cool as a cucumber", body: "This shirt is made of premium textiles. The weave is completely breathable and handles dynamic washing safely.", date: "12 July 2023", likes: 34 }
            ].map((rev, idx) => (
              <div key={idx} className="border border-zinc-200/70 rounded-2xl p-4 flex flex-col bg-white hover:border-zinc-400 transition shadow-sm justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-amber-400 stroke-amber-400" />)}
                    </div>
                    <span className="text-[10px] text-zinc-400 font-bold">{rev.date}</span>
                  </div>
                  <h4 className="text-xs font-black text-zinc-900 mt-2">{rev.author}</h4>
                  <p className="text-xs font-medium text-zinc-500 leading-relaxed mt-1.5 line-clamp-3">{rev.body}</p>
                </div>
                <div className="flex gap-3 mt-4 border-t border-zinc-100 pt-3 text-[10px] font-black text-zinc-400">
                  <button className="flex items-center gap-1 hover:text-zinc-900"><ThumbsUp size={11}/> {rev.likes}</button>
                  <button className="flex items-center gap-1 hover:text-zinc-900"><ThumbsDown size={11}/> 0</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5: BOTTOM HORIZONTAL PRODUCTS GRIDS CAROUSEL */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-black text-zinc-900 tracking-tight">Best Seller</h3>
            <div className="flex gap-1.5">
              <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 transition shadow-sm"><ChevronLeft size={16}/></button>
              <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-zinc-200 bg-zinc-900 text-white hover:bg-zinc-800 transition shadow-sm"><ChevronRight size={16}/></button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bestSellers.map((item) => (
              <div key={item.id} className="bg-white border border-zinc-200/80 rounded-2xl p-2.5 flex flex-col justify-between hover:border-zinc-900 hover:shadow-xl transition-all duration-300 group relative">
                <div className="absolute top-4 left-4 z-10 h-5 w-5 bg-amber-500 text-white text-[10px] font-black flex items-center justify-center rounded-md shadow-sm">
                  {item.id}
                </div>
                <div className="w-full aspect-[4/3] rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center overflow-hidden p-2">
                  <img src={item.image} className="object-contain h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-500"/>
                </div>
                <div className="pt-3 flex flex-col gap-1 px-1">
                  <h4 className="text-xs font-bold text-zinc-800 line-clamp-1 leading-tight group-hover:text-zinc-950">{item.title}</h4>
                  <div className="flex items-center gap-1 text-[10px] font-black text-zinc-400 mt-0.5">
                    <div className="flex items-center text-zinc-800 gap-0.5">
                      <Star size={9} className="fill-amber-400 stroke-amber-400"/>
                      <span>{item.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{item.sold} Sold</span>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-2">
                    <span className="text-xs font-black text-zinc-900">{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}