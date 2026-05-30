"use client";

import React from "react";
import { Zap, ArrowUpRight } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const footerData: FooterSection[] = [
  {
    title: "Hassan Electronics",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Our Blog", href: "#" },
      { label: "Official Store Locator", href: "#" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "Flash Sales", href: "#" },
      { label: "Best Sellers", href: "#" },
      { label: "New Arrivals", href: "#" },
      { label: "Special Offers", href: "#" },
    ],
  },
  {
    title: "Sell",
    links: [
      { label: "Merchant Hub", href: "#" },
      { label: "Brand Index Registration", href: "#" },
      { label: "Seller Education Center", href: "#" },
      { label: "B2B Partnership", href: "#" },
    ],
  },
  {
    title: "Guide and Help",
    links: [
      { label: "Customer Care", href: "#" },
      { label: "Terms & Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "FAQ Support", href: "#" },
    ],
  },
];

// Clean inline SVGs to fix the Lucide module export compilation errors completely
const socialIcons = [
  {
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
      </svg>
    ),
    href: "#",
    label: "Facebook",
  },
  {
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: "#",
    label: "Twitter",
  },
  {
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C22 8.68 22 12 22 12s0 3.32-.42 4.814a2.436 2.436 0 01-1.768 1.768c-1.494.42-4.812.42-4.812.42s-3.318 0-4.814-.42a2.436 2.436 0 01-1.768-1.768C8 15.32 8 12 8 12s0-3.32.42-4.814a2.436 2.436 0 011.768-1.768C11.682 5 15 5 15 5s3.318 0 4.812.418zM13.5 14.5l5-2.5-5-2.5v5z" clipRule="evenodd" />
      </svg>
    ),
    href: "#",
    label: "Youtube",
  },
  {
    icon: (
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01" />
      </svg>
    ),
    href: "#",
    label: "Instagram",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111113] text-zinc-400 py-16 sm:py-20 tracking-tight select-none border-t border-zinc-900/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Main Content Grid Block */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-start pb-16 border-b border-zinc-900">
          
          {/* Left Column: Brand Column Presentation */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shrink-0">
                <Zap size={15} className="fill-black" />
              </div>
              <span className="text-xl font-black tracking-tight text-white uppercase">
                Hassan<span className="text-zinc-400 font-light lowercase">.</span>co
              </span>
            </div>
            
            {/* Fixed Tailwind Lint Rule suggestCanonicalClasses: max-w-[280px] -> max-w-70 */}
            <p className="text-xs sm:text-sm text-zinc-500 font-medium max-w-70 leading-relaxed">
              "Let’s Shop Beyond Boundaries" — Delivering premium tech, curated fashion lookbooks, and flagship spaces natively.
            </p>

            {/* Social Media Link Connectors */}
            <div className="flex items-center gap-3 mt-2">
              {socialIcons.map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  aria-label={soc.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800/60 text-zinc-400 transition-all duration-300 hover:bg-white hover:text-black hover:border-transparent active:scale-90"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Columns: Structured Navigation Links Hub */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {footerData.map((section, secIdx) => (
              <div key={secIdx} className="flex flex-col gap-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-200">
                  {section.title}
                </h4>
                
                <ul className="flex flex-col gap-3">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a
                        href={link.href}
                        className="group relative inline-flex items-center gap-0.5 text-xs sm:text-sm font-medium text-zinc-500 transition-colors duration-200 hover:text-white"
                      >
                        <span>{link.label}</span>
                        {/* Fixed Tailwind Lint Rule suggestCanonicalClasses: h-[1px] -> h-px */}
                        <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Metadata Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] font-medium text-zinc-600">
          <p>© 2001 - {currentYear} Hassan Electronics. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors duration-200 flex items-center gap-0.5">
              Global Server Status <ArrowUpRight size={10} />
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors duration-200">
              User Agreement
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}