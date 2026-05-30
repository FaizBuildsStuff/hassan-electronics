"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";
import { 
  Trash2, Plus, Minus, ArrowLeft, ShieldCheck, Ticket, 
  ShoppingBag, ArrowRight, Store, Truck, Sparkles 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const router = useRouter();
  const [voucherCode, setVoucherCode] = useState<string>("");
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [appliedVoucher, setAppliedVoucher] = useState<string>("");

  const formatCurrency = (num: number) => {
    return "Rp" + num.toLocaleString("id-ID");
  };

  const applyPromoCode = () => {
    if (voucherCode.toLowerCase().trim() === "hassan50") {
      setDiscountAmount(Math.round(cartTotal * 0.15)); // 15% Premium Tier code discount activation
      setAppliedVoucher(voucherCode.toUpperCase());
      setVoucherCode("");
    }
  };

  const deliveryFee = cartTotal > 500000 || cartTotal === 0 ? 0 : 25000;
  const platformServiceFee = cartTotal === 0 ? 0 : 2000;
  const grandTotal = cartTotal - discountAmount + deliveryFee + platformServiceFee;

  if (cart.length === 0) {
    return (
      <main className="min-h-[80vh] bg-white flex flex-col items-center justify-center p-6 select-none tracking-tight">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center flex flex-col items-center"
        >
          <div className="h-16 w-16 bg-zinc-50 border border-zinc-100 rounded-full flex items-center justify-center text-zinc-400 mb-5">
            <ShoppingBag size={24} strokeWidth={1.5} />
          </div>
          <h2 className="text-xl font-black text-zinc-900">Your Shopping Bag is Empty</h2>
          <p className="text-xs text-zinc-400 font-medium mt-1.5 max-w-xs leading-relaxed">
            Looks like you haven't added any premium clothing items or gadgets to your collection yet.
          </p>
          <button 
            onClick={() => router.push("/")}
            className="mt-6 inline-flex items-center gap-2 px-6 h-11 bg-zinc-950 text-white rounded-xl text-xs font-bold shadow-lg shadow-zinc-950/10 hover:bg-zinc-800 transition active:scale-95 duration-200"
          >
            <ArrowLeft size={14} /> Explore Collections
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="bg-[#f8f9fa] min-h-screen py-6 sm:py-16 pb-32 sm:pb-16 select-none tracking-tight font-sans text-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header Title */}
        <div className="flex items-baseline justify-between mb-6 sm:mb-8 border-b border-zinc-200/60 pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">Shopping Bag</h1>
            <p className="text-xs text-zinc-400 font-bold mt-0.5">Review your choice items ({cartCount} total vectors)</p>
          </div>
          <button 
            onClick={() => router.push("/")}
            className="text-xs font-bold text-zinc-500 hover:text-zinc-900 transition flex items-center gap-1 group"
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" /> 
            <span className="hidden sm:inline">Continue Shopping</span>
          </button>
        </div>

        {/* Core Layout Split Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* LEFT COLUMN: ACTIVE ITEMS MATRIX LIST */}
          <div className="lg:col-span-8 space-y-3.5 sm:space-y-4">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.size}`}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50, filter: "blur(4px)" }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white rounded-2xl border border-zinc-200/80 p-3.5 sm:p-4 flex gap-4 items-stretch relative group hover:shadow-md transition-all duration-300"
                >
                  {/* Image showcase link layer layout anchor */}
                  <div className="h-20 w-24 sm:h-24 sm:w-28 rounded-xl bg-[#edf0f3] flex items-center justify-center p-2 shrink-0 border border-zinc-100 shadow-inner overflow-hidden self-center sm:self-auto">
                    <img src={item.image} className="object-contain max-h-full max-w-full mix-blend-multiply" alt="" />
                  </div>

                  {/* Core Context Content Row block */}
                  <div className="flex-1 flex flex-col justify-between min-w-0 py-0.5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                        <Store size={11} />
                        <span>{item.merchantName || "Hassan Official Store"}</span>
                      </div>
                      
                      <Link href={`/product/${item.slug}`}>
                        <h3 className="text-sm font-black text-zinc-900 truncate pr-6 hover:text-zinc-700 cursor-pointer leading-tight">
                          {item.title}
                        </h3>
                      </Link>

                      {/* Chosen Options Swatches tags specs */}
                      <div className="flex items-center gap-2 pt-0.5">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-md border border-zinc-200/40">
                          Size: <span className="text-zinc-900 font-black">{item.size}</span>
                        </span>
                        {item.color && (
                          <div className="flex items-center gap-1 text-[10px] font-bold bg-zinc-50 text-zinc-500 px-2 py-0.5 rounded-md border border-zinc-100">
                            <span className="h-2 w-2 rounded-full border border-zinc-300" style={{ backgroundColor: item.color }} />
                            <span>Theme Variant</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Numeric pricing & incremental interactive modifier steps blocks layout */}
                    <div className="flex items-center justify-between mt-3 sm:mt-0 pt-2.5 sm:pt-0 border-t sm:border-0 border-zinc-100">
                      <span className="text-base font-black text-zinc-950 tracking-tight">
                        {formatCurrency(item.priceNum)}
                      </span>

                      <div className="flex items-center border border-zinc-200 bg-zinc-50 rounded-xl h-8 overflow-hidden p-0.5 shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="h-full px-2.5 flex items-center justify-center text-zinc-400 hover:text-zinc-900 disabled:opacity-30 disabled:hover:text-zinc-400 transition"
                        >
                          <Minus size={11} strokeWidth={3} />
                        </button>
                        <span className="text-xs font-extrabold text-zinc-900 w-7 text-center select-none">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="h-full px-2.5 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition"
                        >
                          <Plus size={11} strokeWidth={3} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Ultimate Individual Trash Purge Button */}
                  <button
                    onClick={() => removeFromCart(item.id, item.size)}
                    className="absolute top-3.5 right-3.5 text-zinc-300 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-zinc-50"
                    title="Remove item"
                  >
                    <Trash2 size={15} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: DESKTOP INVOICE CONTAINER SHEET */}
          <div className="lg:col-span-4 space-y-4 hidden lg:block">
            
            {/* Promo Voucher */}
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-4 shadow-sm">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 block mb-2">Discount Coupon Voucher</span>
              <div className="flex gap-2 h-10">
                <div className="flex-1 border border-zinc-200 bg-zinc-50/50 rounded-xl flex items-center px-3 gap-2 focus-within:border-zinc-950 transition-all">
                  <Ticket size={14} className="text-zinc-400" />
                  <input 
                    type="text" 
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    placeholder="Enter coupon (e.g. HASSAN50)" 
                    className="w-full bg-transparent text-xs font-bold uppercase focus:outline-none placeholder-zinc-400 text-zinc-800"
                  />
                </div>
                <button 
                  onClick={applyPromoCode}
                  className="h-full px-4 bg-zinc-950 text-white rounded-xl text-xs font-bold hover:bg-zinc-800 transition shadow-sm active:scale-95"
                >
                  Apply
                </button>
              </div>

              {appliedVoucher && (
                <div className="mt-3 flex items-center justify-between bg-emerald-50 border border-emerald-200/60 rounded-xl px-3 py-2 text-xs font-bold text-emerald-700">
                  <span className="flex items-center gap-1.5"><Sparkles size={13}/> Promo Vouchers {appliedVoucher} Applied</span>
                  <span className="text-[10px] uppercase font-black tracking-wider bg-white px-1.5 py-0.5 rounded-md shadow-sm">15% Off</span>
                </div>
              )}
            </div>

            {/* Calculations Breakdown Invoice */}
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-black text-zinc-900 border-b border-zinc-100 pb-3">Order Invoice Summary</h3>
              
              <div className="space-y-2.5 text-xs font-semibold text-zinc-500">
                <div className="flex justify-between">
                  <span>Subtotal Matrix Price</span>
                  <span className="text-zinc-900 font-bold">{formatCurrency(cartTotal)}</span>
                </div>
                
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Voucher Deductions Promotion</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Courier Shipping</span>
                  <span className="text-zinc-900 font-bold">{deliveryFee === 0 ? "Free Shipping" : formatCurrency(deliveryFee)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Platform Processing Fee</span>
                  <span className="text-zinc-900 font-bold">{formatCurrency(platformServiceFee)}</span>
                </div>
              </div>

              {cartTotal < 500000 && (
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3 text-[11px] font-semibold text-blue-700 flex items-start gap-2">
                  <Truck size={14} className="shrink-0 mt-0.5 text-blue-500" />
                  <p>Add <span className="font-extrabold">{formatCurrency(500000 - cartTotal)}</span> more clean items to claim full **Free Shipping**.</p>
                </div>
              )}

              <div className="border-t border-zinc-100 pt-4 flex items-baseline justify-between">
                <span className="text-sm font-black text-zinc-900">Total Bill</span>
                <h4 className="text-xl font-black text-zinc-950 tracking-tight">
                  {formatCurrency(grandTotal)}
                </h4>
              </div>

              <div className="bg-zinc-50 rounded-xl p-3 border border-zinc-200/40 text-[11px] font-semibold text-zinc-500 flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-zinc-400" /> <span>Secure checkout active</span></div>
                <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">SSL 256</span>
              </div>

              <button className="w-full mt-2 h-12 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-zinc-950/10 flex items-center justify-center gap-1.5 transition active:scale-99 group">
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* =========================================================================
          DYNAMIC UNIQUE MOBILE STICKY FLOATING CHECKOUT PANEL VIEWPORT
          ========================================================================= */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-zinc-200/80 px-5 py-4 shadow-2xl flex lg:hidden items-center justify-between gap-4 animate-slideUp">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">Total Subtotal</span>
          <span className="text-xl font-black text-zinc-950 tracking-tight">
            {formatCurrency(grandTotal)}
          </span>
        </div>
        <button className="flex-1 max-w-[220px] h-12 bg-zinc-950 text-white text-xs font-bold uppercase tracking-widest rounded-xl active:scale-97 shadow-xl shadow-zinc-950/15 flex items-center justify-center gap-1.5">
          <span>Checkout</span>
          <ArrowRight size={14} />
        </button>
      </div>

    </main>
  );
}