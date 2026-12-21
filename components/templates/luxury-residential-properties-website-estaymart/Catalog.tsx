'use client';

import * as React from 'react';
import { motion, useInView } from "framer-motion";

// Categories data and their mapped images (each has exactly 5 images to show 5 pagination dots)
const categories = [
  {
    id: 'cottages',
    name: 'Cottages',
    images: [
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%201.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%202.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%203.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%204.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%205.png'
    ]
  },
  {
    id: 'townhouses',
    name: 'Townhouses',
    images: [
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%204.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%205.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%206.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%207.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%201.png'
    ]
  },
  {
    id: 'settlements',
    name: 'Settlements',
    images: [
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%207.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%204.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%202.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%206.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%203.png'
    ]
  },
  {
    id: 'investing-spaces',
    name: 'Investing spaces',
    images: [
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%206.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%201.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%203.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%202.png',
      'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%207.png'
    ]
  }
];

// Interactive pixel grid shatter transition and cursor magnifier component
export function ShatterImage({ src, alt, indexOffset }: { src: string; alt: string; indexOffset: number }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = React.useState({ x: 0.5, y: 0.5 });
  const [isHovered, setIsHovered] = React.useState(false);

  // We use a responsive 5x5 grid (25 blocks) for a premium shattering / pixel lens hover effect
  const rows = 5;
  const cols = 5;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const [currentSrc, setCurrentSrc] = React.useState(src);
  const [previousSrc, setPreviousSrc] = React.useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  if (src !== currentSrc) {
    setPreviousSrc(currentSrc);
    setCurrentSrc(src);
    setIsTransitioning(true);
  }

  React.useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [currentSrc, isTransitioning]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full overflow-hidden shadow-md bg-[#A0A0A0] select-none"
      style={{ borderRadius: 0 }}
    >
      {/* 1. Base Solid Image layer: Displays previousSrc during transitions and currentSrc when idle, ensuring 100% no blank frames */}
      <img
        src={isTransitioning ? (previousSrc || currentSrc) : currentSrc}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
        style={{ borderRadius: 0 }}
      />

      {/* 2. Overlapping transition/hover grid of shattered blocks */}
      {(isTransitioning || isHovered) && (
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 w-full h-full bg-black/5 pointer-events-none">
          {Array.from({ length: rows * cols }).map((_, i) => {
            const r = Math.floor(i / cols);
            const c = i % cols;

            const leftPercent = (c / (cols - 1)) * 100;
            const topPercent = (r / (rows - 1)) * 100;

            const tileX = c / (cols - 1);
            const tileY = r / (rows - 1);
            const dx = tileX - mousePos.x;
            const dy = tileY - mousePos.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Staggered delay for shatter transitions
            const entryDelay = (r + c) * 0.04 + indexOffset * 0.08;

            // Hover state: subtle gap (scale 0.95), dynamic rotation & coordinate offset
            const tileScale = isHovered ? 0.95 : 1.0;
            const tileRotate = isHovered ? dx * -15 : 0;
            const tileTranslateX = isHovered ? dx * 8 : 0;
            const tileTranslateY = isHovered ? dy * 8 : 0;

            // Magnification zoom inside the specific tile
            const zoomAmount = isHovered ? Math.max(1, 1.25 - distance * 0.4) : 1;

            return (
              <motion.div
                key={`${currentSrc}-${i}`}
                initial={isTransitioning ? { scale: 0, opacity: 0, rotate: -25 } : { scale: 1, opacity: 1, rotate: 0 }}
                animate={{
                  scale: tileScale,
                  opacity: 1,
                  rotate: tileRotate,
                  x: tileTranslateX,
                  y: tileTranslateY,
                }}
                transition={isTransitioning ? {
                  scale: { type: 'spring', stiffness: 120, damping: 14, delay: entryDelay },
                  opacity: { duration: 0.3, delay: entryDelay },
                  rotate: { type: 'spring', stiffness: 100, damping: 12, delay: entryDelay },
                } : {
                  type: 'spring',
                  stiffness: 150,
                  damping: 15,
                }}
                className={`relative overflow-hidden w-full h-full pointer-events-none transition-[border-color,box-shadow] duration-150 ${
                  isHovered ? 'border-[0.5px] border-white/20 shadow-inner' : 'border-none'
                }`}
                style={{ borderRadius: 0 }}
              >
                <div
                  className="absolute w-[500%] h-[500%] pointer-events-none"
                  style={{
                    backgroundImage: `url(${currentSrc})`,
                    backgroundSize: '100% 100%',
                    left: `-${c * 100}%`,
                    top: `-${r * 100}%`,
                    transform: `scale(${zoomAmount})`,
                    transformOrigin: `${leftPercent}% ${topPercent}%`,
                    borderRadius: 0,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Catalog() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.2, once: false });

  const [activeCategoryIndex, setActiveCategoryIndex] = React.useState(0);
  const [activeSlide, setActiveSlide] = React.useState(0);

  const activeCategory = categories[activeCategoryIndex];

  // Auto slide rotation of images within the active category
  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % activeCategory.images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeCategoryIndex, activeCategory.images.length]);

  const handleCategoryClick = (index: number) => {
    setActiveCategoryIndex(index);
    setActiveSlide(0); // Reset slide on category change
  };

  return (
    <motion.div
      ref={containerRef}
      id="catalog-section"
      className="relative lg:sticky top-0 w-full min-h-svh lg:h-svh overflow-hidden flex flex-col bg-transparent z-10"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/*
        EXPANDING BACKGROUND LAYER (From Bottom to Top)
        Animates up from 100% inset when entering the viewport,
        and smoothly hides when scrolling away.
      */}
      <motion.div
        className="absolute inset-0 bg-[#C0C0C0] pointer-events-none"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={isInView ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: 'inset(100% 0% 0% 0%)' }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        style={{ zIndex: 0 }}
      />

      {/* Main Content Area */}
      <div
        className="relative w-full px-4 md:px-6 lg:px-8 xl:px-[48px] 2xl:px-[64px] py-16 lg:py-[6vh] flex flex-col justify-between h-full lg:overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {/* DESKTOP LAYOUT (lg and up) */}
        <div className="hidden lg:flex flex-col gap-10 xl:gap-[64px] w-full">
          {/* Top Row: Category List left, Heading block right */}
          <div className="flex flex-row items-end justify-between gap-12 xl:gap-[96px] w-full">
            {/* Left: Category Click Lists */}
            <div className="flex flex-col items-start gap-[6px] flex-1">
              {categories.map((cat, idx) => {
                const isActive = activeCategoryIndex === idx;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(idx)}
                    className="text-left py-1 cursor-pointer transition-all duration-300 hover:translate-x-2 focus:outline-none"
                    style={{
                      color: isActive ? '#322720' : 'rgba(50, 39, 32, 0.70)',
                      fontFamily: 'var(--font-dm-sans), sans-serif',
                      fontSize: '32px',
                      fontStyle: 'normal',
                      fontWeight: isActive ? 600 : 400,
                      lineHeight: 'normal',
                      letterSpacing: '-1px',
                    }}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Right: Section Title & Heading */}
            <div className="flex flex-col items-start gap-8 xl:gap-[64px] w-[55%] xl:w-[626px] shrink-0">
              {/* Title */}
              <span
                style={{
                  color: '#322720',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: '24px',
                  fontStyle: 'normal',
                  fontWeight: 400,
                  lineHeight: 'normal',
                  letterSpacing: '-0.6px',
                }}
              >
                02/ Catalog
              </span>

              {/* Heading in 2 lines */}
              <h2 className="flex flex-col text-left gap-0">
                <span
                  style={{
                    color: '#322720',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(44px, 4.4vw, 64px)',
                    fontStyle: 'normal',
                    fontWeight: 500,
                    lineHeight: '108%',
                    letterSpacing: '-1px',
                  }}
                >
                  Spaces crafted
                </span>
                <span
                  style={{
                    color: '#322720',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(44px, 4.4vw, 64px)',
                    fontStyle: 'normal',
                    fontWeight: 500,
                    lineHeight: '108%',
                    letterSpacing: '-1px',
                  }}
                >
                  for the way you live
                </span>
              </h2>
            </div>
          </div>

          {/* Middle Row: Img Card left, Subheading right */}
          <div className="flex flex-row items-end gap-12 xl:gap-[274px] w-full">
            {/* Left Image Card Row (gap 24px) */}
            <div className="flex items-end gap-[24px] flex-1 h-[334px]">
              <div className="flex-1 h-full">
                <ShatterImage
                  src={activeCategory.images[activeSlide]}
                  alt={`${activeCategory.name} image 1`}
                  indexOffset={0}
                />
              </div>
              <div className="flex-1 h-full">
                <ShatterImage
                  src={activeCategory.images[(activeSlide + 1) % activeCategory.images.length]}
                  alt={`${activeCategory.name} image 2`}
                  indexOffset={1}
                />
              </div>
            </div>

            {/* Right Row Subheading */}
            <p
              style={{
                width: '412px', maxWidth: '40%', flexShrink: 0,
                color: 'rgba(50, 39, 32, 0.80)',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: '20px',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: '30px',
                letterSpacing: '-0.6px',
              }}
            >
              Explore our handpicked collection of homes designed for comfort, style, and today&apos;s lifestyle needs.
            </p>
          </div>

          {/* Bottom Row: Pagination */}
          <div className="pt-8">
            <div className="flex items-center gap-[10px] w-full">
              {activeCategory.images.map((_, dotIdx) => {
                const isDotActive = activeSlide === dotIdx;
                return (
                  <button
                    key={dotIdx}
                    onClick={() => setActiveSlide(dotIdx)}
                    className="focus:outline-none cursor-pointer transition-all duration-500 relative h-3 rounded-full"
                    style={{
                      width: isDotActive ? '70px' : '12px',
                      backgroundColor: isDotActive ? '#322720' : 'rgba(50, 39, 32, 0.30)',
                    }}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE/TABLET RESPONSIVE LAYOUT (<lg) */}
        <div className="flex lg:hidden flex-col w-full">
          {/* 1. Title, Heading Row */}
          <div className="flex flex-col items-start gap-6 w-full">
            {/* Title */}
            <span
              style={{
                color: '#322720',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: '20px',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: 'normal',
                letterSpacing: '-0.6px',
              }}
            >
              02/ Catalog
            </span>

            {/* Heading in 2 lines */}
            <h2 className="flex flex-col text-left gap-0">
              <span
                style={{
                  color: '#322720',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: 'clamp(40px, 8vw, 56px)',
                  fontStyle: 'normal',
                  fontWeight: 500,
                  lineHeight: '108%',
                  letterSpacing: '-1px',
                }}
              >
                Spaces crafted
              </span>
              <span
                style={{
                  color: '#322720',
                  fontFamily: 'var(--font-dm-sans), sans-serif',
                  fontSize: 'clamp(40px, 8vw, 56px)',
                  fontStyle: 'normal',
                  fontWeight: 500,
                  lineHeight: '108%',
                  letterSpacing: '-1px',
                }}
              >
                for the way you live
              </span>
            </h2>
          </div>

          {/* Spacer 1: "top row to middle (list row) row gap 48px" */}
          <div className="h-[48px]" />

          {/* 2. List Row (Categories) */}
          <div className="flex flex-col items-start gap-2 w-full">
            {categories.map((cat, idx) => {
              const isActive = activeCategoryIndex === idx;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(idx)}
                  className="text-left py-0.5 cursor-pointer transition-all duration-300 hover:translate-x-1 focus:outline-none"
                  style={{
                    color: isActive ? '#322720' : 'rgba(50, 39, 32, 0.70)',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(24px, 4vw, 28px)',
                    fontStyle: 'normal',
                    fontWeight: isActive ? 600 : 400,
                    lineHeight: 'normal',
                    letterSpacing: '-1px',
                  }}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Spacer 2: "middle row to img row gap 32px" */}
          <div className="h-[32px]" />

          {/* 3. Img Row (Shatter images) */}
          {/* Tablet: side-by-side (2 images) with 16px gap. Mobile: single image. */}
          <div className="w-full">
            {/* Tablet view (sm:flex, hidden on mobile) with 16px gap */}
            <div className="hidden sm:flex items-center gap-[16px] w-full h-[280px] md:h-[324px]">
              <div className="flex-1 h-full">
                <ShatterImage
                  src={activeCategory.images[activeSlide]}
                  alt={`${activeCategory.name} image 1`}
                  indexOffset={0}
                />
              </div>
              <div className="flex-1 h-full">
                <ShatterImage
                  src={activeCategory.images[(activeSlide + 1) % activeCategory.images.length]}
                  alt={`${activeCategory.name} image 2`}
                  indexOffset={1}
                />
              </div>
            </div>

            {/* Mobile view (flex, hidden on sm) */}
            <div className="flex sm:hidden w-full h-[240px]">
              <ShatterImage
                src={activeCategory.images[activeSlide]}
                alt={`${activeCategory.name} active slide`}
                indexOffset={0}
              />
            </div>
          </div>

          {/* Spacer 3: "img row to pagination row gap 24px" */}
          <div className="h-[24px]" />

          {/* 4. Pagination Row */}
          <div className="flex items-center gap-[10px] w-full">
            {activeCategory.images.map((_, dotIdx) => {
              const isDotActive = activeSlide === dotIdx;
              return (
                <button
                  key={dotIdx}
                  onClick={() => setActiveSlide(dotIdx)}
                  className="focus:outline-none cursor-pointer transition-all duration-500 relative h-3 rounded-full"
                  style={{
                    width: isDotActive ? '70px' : '12px',
                    backgroundColor: isDotActive ? '#322720' : 'rgba(50, 39, 32, 0.30)',
                  }}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              );
            })}
          </div>

          {/* 5. Subheading for Mobile/Tablet */}
          <div className="mt-8 w-full max-w-[412px]">
            <p
              style={{
                color: 'rgba(50, 39, 32, 0.80)',
                fontFamily: 'var(--font-dm-sans), sans-serif',
                fontSize: '16px',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: '24px',
                letterSpacing: '-0.6px',
              }}
            >
              Explore our handpicked collection of homes designed for comfort, style, and today&apos;s lifestyle needs.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
