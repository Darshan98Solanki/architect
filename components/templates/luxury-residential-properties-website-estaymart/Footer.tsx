"use client";

import React from "react";
import { motion } from "framer-motion";
import { RollingText } from "./Header";
import TechText from "@/components/TechText";

export default function Footer({ className }: { className?: string }) {
  const exploreLinks: [string, string][] = [
    ["Residences", "#book-property-section"],
    ["About Us", "#about-us-section"],
    ["Services", "#services-section"],
    ["Gallery", "#step360-section"],
    ["Sustainable Living", "#catalog-section"],
    ["Contact", "#contact-section"],
  ];

  return (
    <>
      <footer data-crosshair-theme="dark" className={"relative z-50 w-full bg-[#1F1F1F] selection:bg-white selection:text-black overflow-hidden " + (className || "")} style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}>

        {/* Top Footer Content */}
        <div className="py-16 md:py-[80px] px-4 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-[1440px] mx-auto border-b border-white/10">

          {/* Column 1: Brand + CTA */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-[8px] mb-[16px]">
              <span style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }} className="text-[12px] text-[#888888] font-semibold tracking-wider uppercase">A Better Way to Live</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }} className="text-[32px] sm:text-[36px] md:text-[40px] font-bold text-white leading-[1.1] mb-[28px] tracking-tighter">
              Your Vision of <br /> Sustainable <br /> Living
            </h2>
            <motion.button
              initial="initial"
              whileHover="hover"
              className="inline-flex bg-white shadow-[0_8px_30px_rgba(50,39,32,0.06)] hover:shadow-[0_12px_40px_rgba(50,39,32,0.12)] rounded-full px-[24px] py-[13px] items-center justify-center gap-[10px] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0 overflow-hidden"
              onClick={() => document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <RollingText
                text="Explore Properties"
                style={{
                  color: '#322720',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  letterSpacing: '-0.4px',
                  lineHeight: 'normal',
                }}
              />
              <img
                src="https://cdn.jiro.build/EstayMart/SVG/arrow-right.svg"
                alt="Arrow Right"
                className="w-[24px] h-[24px] object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.button>
          </div>

          {/* Container for Explore, Resources, and Contact columns */}
          <div className="lg:col-span-8 flex justify-start lg:justify-end">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-8 w-full max-w-[560px]">
              {/* Column 2: Explore */}
              <div style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }} className="w-full max-w-[140px]">
                <p className="text-[12px] text-[#888888] font-semibold mb-[16px] uppercase tracking-widest">Explore</p>
                <ul className="flex flex-col gap-[10px]">
                  {exploreLinks.map(([item, href]) => (
                    <li key={item}>
                      <a href={href} className="text-[15px] font-medium text-white hover:text-white/70 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Resources */}
              <div style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }} className="w-full max-w-[140px]">
                <p className="text-[12px] text-[#888888] font-semibold mb-[16px] uppercase tracking-widest">Resources</p>
                <ul className="flex flex-col gap-[10px]">
                  {["Buying Guide", "Investment", "FAQs", "Blog", "Market Insights", "Careers"].map((item: string) => (
                    <li key={item}>
                      <a href="#" className="text-[15px] font-medium text-white hover:text-white/70 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Contact */}
              <div style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }} className="flex flex-col w-full max-w-[180px]">
                <p className="text-[12px] text-[#888888] font-semibold mb-[16px] uppercase tracking-widest">Contact</p>
                <div className="flex flex-col gap-[10px]">
                  <a href="mailto:hello@estaymart.com" className="text-[15px] text-white hover:text-white/70 transition-colors">hello@estaymart.com</a>
                  <a href="tel:+12145550138" className="text-[15px] text-white hover:text-white/70 transition-colors">+1 (214) 555-0138</a>
                  <p className="text-[15px] text-white mt-1">1234 Maple Avenue</p>
                  <p className="text-[15px] text-white">Greenfield, TX 75701</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Middle Row: Copyright + Links */}
        <div className="py-[24px] px-4 md:px-12 lg:px-16 flex flex-col sm:flex-row gap-3 justify-between items-center text-center text-[13px] text-[#888888] border-b border-white/5 max-w-[1440px] mx-auto">
          <p style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }}>© Rudra Design {new Date().getFullYear()}. All rights reserved.</p>
          <div style={{ fontFamily: 'var(--font-dm-sans), sans-serif' }} className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

        {/* Bottom Brand Image Bar */}
        <div className="mx-4 md:mx-12 lg:mx-16 my-10 md:my-[40px] relative h-[280px] sm:h-[360px] md:h-[440px] rounded-[24px] sm:rounded-[32px] overflow-hidden group border border-white/5 shadow-2xl">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-[20s] ease-linear group-hover:scale-105"
          >
            <source src="https://cdn.jiro.build/EstayMart/All%20Images/EstayMart%20footer%20video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/30" />

          {/* Brand Text Overlay */}
          {/* Interactive wordmark (React Bits TechText): letters turn to dashed outlines under the cursor and can be dragged */}
          <div className="absolute inset-0 text-white">
          <TechText
            text="Rudra Design"
            fontSize={240}
            fontWeight={500}
            letterSpacing={-0.05}
            color="#ffffff"
            accentColor="rgba(255,255,255,0.85)"
            labels={false}
          />
          </div>
        </div>
      </footer>
    </>
  );
}
