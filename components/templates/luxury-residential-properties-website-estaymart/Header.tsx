"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { Menu, X } from "lucide-react";

const line1ContainerVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.1,
    },
  },
};

const line2ContainerVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.4,
    },
  },
};

const line3ContainerVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.7,
    },
  },
};

const titleLetterVariants: Variants = {
  initial: { y: "100%", opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      damping: 14,
      stiffness: 140,
    },
  },
};

const firstLineVariants: Variants = {
  initial: (index: number) => ({
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    },
  }),
  hover: (index: number) => ({
    y: "100%",
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    },
  }),
};

const secondLineVariants: Variants = {
  initial: (index: number) => ({
    y: "-100%",
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    },
  }),
  hover: (index: number) => ({
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    },
  }),
};

export function RollingText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const letters = text.split("");
  return (
    <span className={"relative inline-flex overflow-hidden " + (className || "")} style={style}>
      <span className="invisible select-none" aria-hidden="true">{text}</span>

      <span className="absolute inset-0 flex select-none">
        {letters.map((char, index) => (
          <motion.span
            key={index}
            custom={index}
            variants={firstLineVariants}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>

      <span className="absolute inset-0 flex select-none">
        {letters.map((char, index) => (
          <motion.span
            key={index}
            custom={index}
            variants={secondLineVariants}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export default function Header({ className }: { className?: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [activeMenu, setActiveMenu] = React.useState("Home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  // Pointer position is written straight to CSS variables: no React re-render per mouse move.
  const trackPointer = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", clientX - rect.left + "px");
    el.style.setProperty("--my", clientY - rect.top + "px");
    el.style.setProperty("--r", "145px");
    el.style.setProperty("--s", "1.1");
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => trackPointer(e.clientX, e.clientY);

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) trackPointer(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleMouseLeave = () => {
    containerRef.current?.style.setProperty("--r", "0px");
    containerRef.current?.style.setProperty("--s", "1");
  };

  const scrollTo = (selector: string) => document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });

  const menuItems = ["Home", "About", "Properties", "Services", "Gallery"];
  const menuTargets: Record<string, string> = {
    Home: "#estaymart-header-container",
    About: "#about-us-section",
    Properties: "#catalog-section",
    Services: "#services-section",
    Gallery: "#step360-section",
  };

  const revelMask =
    "radial-gradient(circle var(--r, 0px) at var(--mx, 0px) var(--my, 0px), black 0%, rgba(0,0,0,0.95) 50%, rgba(0,0,0,0) 100%)";

  return (
    <>
      <div
        id="estaymart-header-container"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseLeave}
        className={"relative w-full h-svh min-h-[600px] overflow-hidden flex flex-col justify-between bg-[#FDF9F6] " + (className || "")}
      >
        <video
          id="bg-video"
          src="https://cdn.jiro.build/EstayMart/All%20Images/section%20BG%20birds.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          style={{ zIndex: 0 }}
        />

        <motion.img
          id="bg-img-lite-hills"
          src="https://cdn.jiro.build/EstayMart/All%20Images/Lite%20Hills.png"
          alt="Lite Hills"
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring" as const, stiffness: 45, damping: 20, duration: 1.4 }}
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          style={{ zIndex: 1 }}
          referrerPolicy="no-referrer"
        />

        <motion.div
          id="bg-img-revel-hills-wrapper"
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring" as const, stiffness: 45, damping: 20, duration: 1.4 }}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
          style={{
            WebkitMaskImage: revelMask,
            maskImage: revelMask,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            zIndex: 2,
          }}
        >
          <img
            id="bg-img-revel-hills"
            src="https://cdn.jiro.build/EstayMart/All%20Images/Revel%20hills.png"
            alt="Revel Hills"
            className="w-full h-full object-cover"
            style={{
              transform: "scale(var(--s, 1))",
              transformOrigin: "var(--mx, 50%) var(--my, 50%)",
              transition: "transform 0.15s ease-out",
              willChange: "transform",
            }}
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.img
          id="house-img-overlay"
          src="https://cdn.jiro.build/EstayMart/All%20Images/only%20house.png"
          alt="Only House"
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring" as const, stiffness: 45, damping: 20, duration: 1.4, delay: 1.2 }}
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          style={{ zIndex: 3 }}
          referrerPolicy="no-referrer"
        />

        <header
          id="main-navigation"
          className="relative w-full pt-[12px] md:pt-[14px] lg:pt-[16px] px-4 md:px-6 lg:px-8 xl:px-[48px] 2xl:px-[64px]"
          style={{ zIndex: 10 }}
        >
          <div className="flex items-center justify-between h-[48px]">
            <div className="flex items-center">
              <img
                src="https://cdn.jiro.build/EstayMart/SVG/EstayMart%20logo.svg"
                alt="EstayMart"
                className="h-[28px] lg:h-[40px] w-auto max-w-[200px] object-contain select-none"
                referrerPolicy="no-referrer"
              />
            </div>

            <nav className="hidden lg:flex items-center gap-[32px] mx-auto">
              {menuItems.map((item) => {
                const isActive = activeMenu === item;
                return (
                  <button
                    key={item}
                    onClick={() => { setActiveMenu(item); scrollTo(menuTargets[item]); }}
                    className="transition-all duration-300 relative cursor-pointer py-1"
                    style={{
                      color: isActive ? "#322720" : "rgba(50, 39, 32, 0.80)",
                      fontFamily: 'var(--font-dm-sans), sans-serif',
                      fontSize: "18px",
                      fontStyle: "normal",
                      fontWeight: isActive ? 600 : 400,
                      lineHeight: "normal",
                      letterSpacing: "-0.6px",
                    }}
                  >
                    {item}
                    {isActive && (
                      <motion.div
                        layoutId="navUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#322720]"
                        transition={{ type: "spring" as const, stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center">
              <motion.button
                initial="initial"
                whileHover="hover"
                onClick={() => scrollTo("#contact-section")}
                className="flex justify-center items-center gap-[10px] px-[14px] py-[8px] border border-[#322720] rounded-full hover:bg-white hover:border-transparent transition-all duration-300 cursor-pointer active:scale-95 overflow-hidden"
                style={{
                  color: "#322720",
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: "18px",
                  fontStyle: "normal",
                  fontWeight: 500,
                  lineHeight: "normal",
                  letterSpacing: "-0.6px",
                }}
              >
                <RollingText text="Contact Agent" />
              </motion.button>
            </div>

            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-[#322720] hover:bg-black/5 rounded-full transition-colors cursor-pointer"
                aria-label="Toggle Menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              key="mobile-drawer"
              id="mobile-drawer"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" as const }}
              className="absolute top-[64px] left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-[#322720]/10 flex flex-col items-center py-6 px-6 gap-6 lg:hidden"
            >
              <div className="flex flex-col items-center gap-4 w-full">
                {menuItems.map((item) => {
                  const isActive = activeMenu === item;
                  return (
                    <button
                      key={item}
                      onClick={() => {
                        setActiveMenu(item);
                        setIsMobileMenuOpen(false);
                        scrollTo(menuTargets[item]);
                      }}
                      className={"w-full text-center py-2 transition-all duration-300 cursor-pointer hover:bg-[#322720] hover:text-white rounded-full px-4 " + (isActive ? "text-[#322720] font-semibold" : "text-[#322720]/80 font-normal")}
                      style={{
                        fontFamily: 'var(--font-dm-sans), sans-serif',
                        fontSize: "18px",
                        fontStyle: "normal",
                        lineHeight: "normal",
                        letterSpacing: "-0.6px",
                      }}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="w-full border-t border-[#322720]/10 pt-4 flex justify-center">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    scrollTo("#contact-section");
                  }}
                  className="w-full flex justify-center items-center gap-[10px] px-[14px] py-[10px] border border-[#322720] rounded-full hover:bg-[#322720] hover:text-white transition-all duration-300 cursor-pointer active:scale-95"
                  style={{
                    color: "#322720",
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: "18px",
                    fontStyle: "normal",
                    fontWeight: 500,
                    lineHeight: "normal",
                    letterSpacing: "-0.6px",
                  }}
                >
                  Contact Agent
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main
          className="relative flex-1 flex flex-col justify-center px-4 md:px-6 lg:px-8 xl:px-[48px] 2xl:px-[64px]"
          style={{ zIndex: 10 }}
        >
          <motion.div
            id="hero-content-block"
            initial={{ x: -150, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
            className="flex flex-col items-start gap-[32px] w-full max-w-[692px] select-none"
          >
            <h1
              id="hero-heading"
              className="flex flex-col text-left gap-0 leading-[1.08]"
            >
              <motion.span
                variants={line1ContainerVariants}
                initial="initial"
                animate="animate"
                className="block font-medium text-[#322720] overflow-hidden py-1"
                style={{
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: "clamp(28px, 6vw, 80px)",
                  fontStyle: "normal",
                  lineHeight: "108%",
                  letterSpacing: "2px",
                }}
              >
                {"YOUR VISION".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={titleLetterVariants}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.span>
              <motion.span
                variants={line2ContainerVariants}
                initial="initial"
                animate="animate"
                className="block font-medium text-[#322720] overflow-hidden py-1"
                style={{
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: "clamp(28px, 6vw, 80px)",
                  fontStyle: "normal",
                  lineHeight: "108%",
                  letterSpacing: "2px",
                }}
              >
                {"OF SUSTAINABLE".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={titleLetterVariants}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.span>
              <span
                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-[24px] font-medium text-[#322720]"
                style={{
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: "clamp(28px, 6vw, 80px)",
                  fontStyle: "normal",
                  lineHeight: "108%",
                  letterSpacing: "2px",
                }}
              >
                <motion.span
                  variants={line3ContainerVariants}
                  initial="initial"
                  animate="animate"
                  className="inline-block overflow-hidden py-1"
                >
                  {"LIVING".split("").map((char, index) => (
                    <motion.span
                      key={index}
                      variants={titleLetterVariants}
                      className="inline-block"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.span>

                <motion.button
                  initial="initial"
                  whileHover="hover"
                  onClick={() => scrollTo("#catalog-section")}
                  className="inline-flex bg-white shadow-[0_8px_30px_rgba(50,39,32,0.06)] hover:shadow-[0_12px_40px_rgba(50,39,32,0.12)] rounded-full px-[22px] py-[14px] items-center justify-center gap-[12px] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0 overflow-hidden"
                >
                  <RollingText
                    text="Explore Listings"
                    style={{
                      color: "#322720",
                      fontFamily: 'var(--font-dm-sans), sans-serif',
                      fontSize: "clamp(18px, 2vw, 22px)",
                      fontStyle: "normal",
                      fontWeight: 600,
                      lineHeight: "normal",
                      letterSpacing: "-0.6px",
                    }}
                  />
                  <img
                    src="https://cdn.jiro.build/EstayMart/SVG/arrow-right.svg"
                    alt="Arrow Right"
                    className="w-[28px] h-[28px] object-contain"
                    referrerPolicy="no-referrer"
                  />
                </motion.button>
              </span>
            </h1>

            <motion.p
              id="hero-subheading"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" as const }}
              className="w-full max-w-[424px]"
              style={{
                color: "rgba(50, 39, 32, 0.80)",
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: "clamp(18px, 2vw, 24px)",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "normal",
                letterSpacing: "-0.6px",
              }}
            >
              Whether You&apos;re Searching For A Stylish Urban Retreat Or A Spacious Family Sanctuary.
            </motion.p>
          </motion.div>
        </main>

        <footer
          id="bottom-row-container"
          className="relative w-full px-4 md:px-6 lg:px-8 xl:px-[48px] 2xl:px-[64px] pb-6 md:pb-8 lg:pb-[48px]"
          style={{ zIndex: 10 }}
        >
          <motion.div
            id="bottom-cards-row"
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
            className="flex flex-row items-center gap-[12px] w-full overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory scroll-smooth"
          >
            <div
              id="info-card-01"
              className="flex flex-col justify-between w-[276px] h-[150px] p-[12px_16px] gap-[16px] bg-[#F7EFE9]/40 backdrop-blur-[6px] border border-white/30 rounded-[24px] shadow-sm flex-shrink-0 snap-start"
            >
              <div className="flex flex-col items-start gap-[8px] self-stretch">
                <div className="flex items-center gap-2">
                  <img
                    src="https://cdn.jiro.build/EstayMart/SVG/house%20svg.svg"
                    alt="House Icon"
                    className="w-[20px] h-[20px] object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span
                    style={{
                      color: "#322720",
                      fontFamily: 'var(--font-dm-sans), sans-serif',
                      fontSize: "18px",
                      fontStyle: "normal",
                      fontWeight: 600,
                      lineHeight: "normal",
                      letterSpacing: "-0.6px",
                    }}
                  >
                    Modern Family Home
                  </span>
                </div>
                <p
                  style={{
                    color: "rgba(50, 39, 32, 0.70)",
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                    letterSpacing: "-0.6px",
                  }}
                >
                  1234 Maple Avenue, Greenfield, TX
                </p>
              </div>

              <motion.button
                initial="initial"
                whileHover="hover"
                onClick={() => scrollTo("#book-property-section")}
                className="flex justify-center items-center gap-[10px] self-stretch py-[10px] px-[16px] bg-[#322720] hover:bg-[#4d3c32] rounded-full transition-all duration-300 cursor-pointer active:scale-95 overflow-hidden"
              >
                <RollingText
                  text="View Details"
                  style={{
                    color: "#FFF",
                    textAlign: "center",
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "normal",
                    letterSpacing: "-0.6px",
                  }}
                />
              </motion.button>
            </div>

            <div
              id="image-card-02"
              className="flex flex-col items-start w-[200px] h-[150px] p-[4px] gap-[10px] rounded-[16px] bg-white/20 border border-white/20 backdrop-blur-[6px] flex-shrink-0 snap-start"
            >
              <img
                src="https://cdn.jiro.build/EstayMart/All%20Images/card%201.png"
                alt="Luxury Living Interior Room 1"
                className="flex-1 w-full h-full object-cover rounded-[12px] select-none"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              id="image-card-03"
              className="flex flex-col items-start w-[200px] h-[150px] p-[4px] gap-[10px] rounded-[16px] bg-white/20 border border-white/20 backdrop-blur-[6px] flex-shrink-0 snap-start"
            >
              <img
                src="https://cdn.jiro.build/EstayMart/All%20Images/card%202.png"
                alt="Luxury Living Interior Room 2"
                className="flex-1 w-full h-full object-cover rounded-[12px] select-none"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </footer>
      </div>
    </>
  );
}
