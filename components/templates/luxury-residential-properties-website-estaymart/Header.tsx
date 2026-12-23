"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import SkyDive from "./SkyDive";
import TechText from "@/components/TechText";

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
  const [activeMenu, setActiveMenu] = React.useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const router = useRouter();
  // "#id" scrolls to a section on this page; "/path" opens another page.
  const scrollTo = (target: string) =>
    target.startsWith("/") ? router.push(target) : document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });

  const menuItems = ["Services", "Process", "Projects", "About", "Contact"];
  const menuTargets: Record<string, string> = {
    Projects: "/projects",
    Services: "#services-section",
    Process: "#process-section",
    About: "#about-us-section",
    Contact: "#contact-section",
  };

  return (
    <>
      <div
        id="estaymart-header-container"
        ref={containerRef}
        data-crosshair-theme="dark"
        className={"relative w-full h-svh min-h-[600px] overflow-hidden flex flex-col justify-between bg-[#0d1420] select-none " + (className || "")}
      >
        {/* Endless zoom dive through 33 nested photographs (auto-drifts; drag with the mouse to steer) */}
        <SkyDive />
        {/* Legibility shades over the picture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 1,
            background:
              "linear-gradient(to bottom, rgba(8,14,26,.42) 0%, rgba(8,14,26,0) 24%), linear-gradient(to top, rgba(6,10,20,.6) 0%, rgba(6,10,20,0) 44%)",
          }}
        />

        <header
          id="main-navigation"
          className="relative w-full pt-[12px] md:pt-[14px] lg:pt-[16px] px-4 md:px-6 lg:px-8 xl:px-[48px] 2xl:px-[64px]"
          style={{ zIndex: 10 }}
        >
          <div className="flex items-center justify-between h-[48px]">
            <div className="flex items-center gap-2 lg:gap-2.5 select-none">
              <img
                src="https://cdn.jiro.build/EstayMart/SVG/house%20svg.svg"
                alt=""
                aria-hidden="true"
                className="h-[24px] lg:h-[32px] w-auto object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
              {/* Same interactive wordmark as the footer (React Bits TechText). The box sets the size: text fits 90% of width / 66% of height. */}
              <div data-no-dive className="w-[150px] h-[34px] lg:w-[200px] lg:h-[46px]">
                <TechText
                  text="Rudra Design"
                  fontSize={30}
                  fontWeight={600}
                  letterSpacing={-0.03}
                  color="#ffffff"
                  accentColor="rgba(255,255,255,0.85)"
                  align="left"
                  labels={false}
                />
              </div>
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
                      color: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.80)",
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
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"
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
                className="flex justify-center items-center gap-[10px] px-[14px] py-[8px] border border-white text-white rounded-full hover:bg-white hover:text-[#322720] hover:border-transparent transition-all duration-300 cursor-pointer active:scale-95 overflow-hidden"
                style={{
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: "18px",
                  fontStyle: "normal",
                  fontWeight: 500,
                  lineHeight: "normal",
                  letterSpacing: "-0.6px",
                }}
              >
                <RollingText text="Book a consultation" />
              </motion.button>
            </div>

            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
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
                  Book a consultation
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
              className="flex flex-col text-left gap-0 leading-[1.08] [text-shadow:0_2px_30px_rgba(0,0,0,.22)]"
            >
              <motion.span
                variants={line1ContainerVariants}
                initial="initial"
                animate="animate"
                className="block font-medium text-white overflow-hidden py-1"
                style={{
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: "clamp(28px, 6vw, 80px)",
                  fontStyle: "normal",
                  lineHeight: "108%",
                  letterSpacing: "2px",
                }}
              >
                {"HOMES SHAPED".split("").map((char, index) => (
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
                className="block font-medium text-white overflow-hidden py-1"
                style={{
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: "clamp(28px, 6vw, 80px)",
                  fontStyle: "normal",
                  lineHeight: "108%",
                  letterSpacing: "2px",
                }}
              >
                {"AROUND HOW".split("").map((char, index) => (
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
                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-[24px] font-medium text-white"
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
                  {"YOU LIVE".split("").map((char, index) => (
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
                  onClick={() => scrollTo("#contact-section")}
                  className="inline-flex bg-white shadow-[0_8px_30px_rgba(50,39,32,0.06)] hover:shadow-[0_12px_40px_rgba(50,39,32,0.12)] rounded-full px-[22px] py-[14px] items-center justify-center gap-[12px] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0 overflow-hidden"
                >
                  <RollingText
                    text="Book a consultation"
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
                    alt=""
                    aria-hidden="true"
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
                color: "rgba(255, 255, 255, 0.85)",
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: "clamp(18px, 2vw, 24px)",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "normal",
                letterSpacing: "-0.6px",
              }}
            >
              We are an architecture studio. We design custom homes, from the first sketch to the day you move in.
            </motion.p>
          </motion.div>
        </main>

      </div>
    </>
  );
}
