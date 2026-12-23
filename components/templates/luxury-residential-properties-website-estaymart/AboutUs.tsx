'use client';

import * as React from 'react';
import { motion, useInView } from "framer-motion";
import Link from "next/link";

// A real link (opens /projects) that keeps the button's hover and entrance animations.
const MotionLink = motion.create(Link);

const letterVariants = {
  initial: { opacity: 0, y: 15 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
      delay: index * 0.015,
    },
  }),
};

// Rolling text hover effect helper (same premium effect as Header)
const firstLineVariants = {
  initial: (index: number) => ({
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    }
  }),
  hover: (index: number) => ({
    y: "100%",
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    }
  })
};

const secondLineVariants = {
  initial: (index: number) => ({
    y: "-100%",
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    }
  }),
  hover: (index: number) => ({
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.02,
    }
  })
};

const buttonVariants = {
  initial: { opacity: 0, scale: 0.9, y: 30 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 100, damping: 15, delay: 0.9 }
  },
  hover: { scale: 1.05, transition: { type: 'spring' as const, stiffness: 300, damping: 20 } }
};

function RollingText({ text, style }: { text: string; style?: React.CSSProperties }) {
  const letters = text.split("");
  return (
    <span className="relative inline-flex overflow-hidden whitespace-nowrap" style={style}>
      {/* Invisible spacer */}
      <span className="invisible select-none" style={style} aria-hidden="true">{text}</span>

      {/* First State Line */}
      <span className="absolute inset-0 flex select-none">
        {letters.map((char, index) => (
          <motion.span
            key={index}
            custom={index}
            variants={firstLineVariants}
            className="inline-block"
            style={style}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>

      {/* Second State Line */}
      <span className="absolute inset-0 flex select-none">
        {letters.map((char, index) => (
          <motion.span
            key={index}
            custom={index}
            variants={secondLineVariants}
            className="inline-block"
            style={style}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export default function AboutUs() {
  const sectionRef = React.useRef<HTMLDivElement>(null);

  // Controls animation state when entering/leaving viewport with custom margin threshold
  const isInView = useInView(sectionRef, { amount: 0.25, once: false });

  // Paragraph text for typing/sequential rendering
  const subheadingText = "Rudra Design is an architecture studio for people building their own home. We keep the process clear and the design honest to the site.";

  return (
    <div
      ref={sectionRef}
      id="about-us-section"
      data-crosshair-theme="dark"
      className="relative w-full overflow-hidden flex flex-col bg-transparent"
    >
      {/*
        EXPANDING BACKGROUND LAYER
        Animates from the middle (0% width/inset) to 100% width on load,
        and collapses back when scrolled away.
      */}
      <motion.div
        className="absolute inset-0 bg-[#181818] pointer-events-none"
        initial={{ clipPath: 'inset(0% 50% 0% 50%)' }}
        animate={isInView ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: 'inset(0% 50% 0% 50%)' }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        style={{ zIndex: 0 }}
      />

      {/* Main Content Area */}
      <div
        className="relative w-full px-4 md:px-6 lg:px-8 xl:px-[48px] 2xl:px-[64px] py-[64px] md:py-[96px] flex flex-col justify-between h-auto"
        style={{ zIndex: 1 }}
      >
        {/* TOP ROW: Title left, large heading right */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-[40px] w-full mb-[32px]">

          {/* Left Title */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="flex-shrink-0 pt-2"
          >
            <span
              style={{
                color: '#FFF',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: 'clamp(16px, 1.8vw, 24px)',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: 'normal',
                letterSpacing: '-0.6px',
              }}
            >
              About the studio
            </span>
          </motion.div>

          {/* Right Heading Row (2 lines) */}
          <div className="flex flex-col items-start lg:items-end w-full lg:w-[677px] max-w-full">
            {/* Line 1: Built with purpose. */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
              className="text-left lg:text-right w-full text-[clamp(40px,8vw,56px)] lg:text-[clamp(26px,4.5vw,64px)]"
              style={{
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontStyle: 'normal',
                fontWeight: 500,
                lineHeight: '108%',
                letterSpacing: '-1px',
              }}
            >
              <span className="text-white/40">Built with </span>
              <span className="text-white">purpose.</span>
            </motion.div>

            {/* Line 2: designed for life. */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.65, ease: 'easeOut' }}
              className="text-left lg:text-right w-full mt-2 text-[clamp(40px,8vw,56px)] lg:text-[clamp(26px,4.5vw,64px)]"
              style={{
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontStyle: 'normal',
                fontWeight: 500,
                lineHeight: '108%',
                letterSpacing: '-1px',
              }}
            >
              <span className="text-white/40">designed </span>
              <span className="text-white">for life.</span>
            </motion.div>
          </div>
        </div>

        {/* MIDDLE ROW: Subheading */}
        <div className="w-full flex justify-start mb-[48px]">
          <div className="w-full max-w-[626px]">
            {isInView ? (
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.80)',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: 'clamp(14px, 1.6vw, 20px)',
                  fontStyle: 'normal',
                  fontWeight: 400,
                  lineHeight: '150%',
                  letterSpacing: '-0.6px',
                }}
              >
                {subheadingText.split(" ").map((word, wordIndex) => (
                  <span key={wordIndex} className="inline-block mr-[0.3em] overflow-hidden">
                    {word.split("").map((char, charIndex) => (
                      <motion.span
                        key={charIndex}
                        custom={wordIndex * 5 + charIndex}
                        variants={letterVariants}
                        initial="initial"
                        animate="animate"
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                ))}
              </p>
            ) : (
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.80)',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: 'clamp(14px, 1.6vw, 20px)',
                  fontStyle: 'normal',
                  fontWeight: 400,
                  lineHeight: '150%',
                  letterSpacing: '-0.6px',
                }}
                className="opacity-0"
              >
                {subheadingText}
              </p>
            )}
          </div>
        </div>

        {/* BOTTOM ROW: see the work (opens /projects), or get in touch */}
        <div className="w-full flex flex-wrap justify-center items-center gap-3">
          <MotionLink
            href="/projects"
            variants={buttonVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            whileHover="hover"
            className="inline-flex bg-white shadow-[0_8px_30px_rgba(50,39,32,0.06)] hover:shadow-[0_12px_40px_rgba(50,39,32,0.12)] rounded-full px-[22px] py-[14px] items-center justify-center gap-[12px] transition-shadow duration-300 cursor-pointer flex-shrink-0 overflow-hidden"
          >
            <RollingText
              text="View our recent work"
              style={{
                color: '#322720',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: 'clamp(18px, 2vw, 22px)',
                fontStyle: 'normal',
                fontWeight: 600,
                lineHeight: 'normal',
                letterSpacing: '-0.6px',
              }}
            />
            <img
              src="https://cdn.jiro.build/EstayMart/SVG/arrow-right.svg"
              alt=""
              aria-hidden="true"
              className="w-[28px] h-[28px] object-contain"
              referrerPolicy="no-referrer"
            />
          </MotionLink>
          <motion.button
            variants={buttonVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            whileHover="hover"
            onClick={() => document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex rounded-full border border-white/40 hover:border-white px-[22px] py-[14px] items-center justify-center transition-colors duration-300 cursor-pointer flex-shrink-0 overflow-hidden"
          >
            <RollingText
              text="Book a consultation"
              style={{
                color: '#ffffff',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: 'clamp(18px, 2vw, 22px)',
                fontStyle: 'normal',
                fontWeight: 500,
                lineHeight: 'normal',
                letterSpacing: '-0.6px',
              }}
            />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
