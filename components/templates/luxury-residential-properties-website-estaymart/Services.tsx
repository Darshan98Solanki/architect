'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ZoomIn, ChevronLeft, ChevronRight, X, Plus, Minus, Maximize2 } from 'lucide-react';

interface CardData {
  id: string;
  heading: string;
  subheading: string;
  image: string;
}

const SERVICES_DATA: CardData[] = [
  {
    id: 'home-planning',
    heading: 'Custom home planning',
    subheading: 'Every home is tailored to your lifestyle, balancing beauty, functionality, and long-term value.',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%201.png',
  },
  {
    id: 'interior-arch',
    heading: 'Interior architecture',
    subheading: 'Crafting modern, spacious interiors that maximize natural light and seamless indoor-outdoor transitions.',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%202.png',
  },
  {
    id: 'landscape-curation',
    heading: 'Landscape curation',
    subheading: 'Designing private botanical gardens, infinity pools, and elegant outdoor dining lounges in harmony with nature.',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%203.png',
  },
  {
    id: 'premium-construction',
    heading: 'Premium construction',
    subheading: 'Constructing structures of enduring quality using sustainable materials and advanced engineering standards.',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%204.png',
  },
];

export default function Services() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const zoomViewportRef = React.useRef<HTMLDivElement>(null);

  // once: false allows card animations to trigger out and in when scrolling back and forth
  const isInView = useInView(sectionRef, { once: false, amount: 0.15 });

  const [activeIndex, setActiveIndex] = React.useState<number>(0);

  // Map zoom state
  const [zoomedImage, setZoomedImage] = React.useState<CardData | null>(null);
  const [zoomScale, setZoomScale] = React.useState<number>(1.5);
  const [resetKey, setResetKey] = React.useState<number>(0);
  const [isGrabbing, setIsGrabbing] = React.useState<boolean>(false);

  // Play video at 0.7x speed
  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7;
    }
  }, []);

  const handleVideoLoaded = () => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7;
    }
  };

  // Zoom origin follows the cursor via CSS variables: no React re-render per mouse move.
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--ox', ((e.clientX - rect.left) / rect.width) * 100 + '%');
    el.style.setProperty('--oy', ((e.clientY - rect.top) / rect.height) * 100 + '%');
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--ox', '50%');
    e.currentTarget.style.setProperty('--oy', '50%');
  };

  const closeZoom = () => {
    setZoomedImage(null);
    setZoomScale(1.5);
  };

  // Explorer open: lock page scroll and close on Escape
  React.useEffect(() => {
    if (!zoomedImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setZoomedImage(null);
      setZoomScale(1.5);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomedImage]);

  // Scroll handler for mobile snap slider
  const handleScroll = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollLeft = container.scrollLeft;
    const itemWidth = container.scrollWidth / SERVICES_DATA.length;
    const newIndex = Math.min(
      SERVICES_DATA.length - 1,
      Math.max(0, Math.round(scrollLeft / itemWidth))
    );
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  };

  // Navigation handlers for mobile slider
  const slideTo = (index: number) => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollLeft = (container.scrollWidth / SERVICES_DATA.length) * index;
    container.scrollTo({
      left: scrollLeft,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  const slidePrev = () => {
    const prev = Math.max(0, activeIndex - 1);
    slideTo(prev);
  };

  const slideNext = () => {
    const next = Math.min(SERVICES_DATA.length - 1, activeIndex + 1);
    slideTo(next);
  };

  // Safe non-passive scroll wheel zoom listener to support scroll zooming like a real map
  React.useEffect(() => {
    const handleWheelZoom = (e: WheelEvent) => {
      if (!zoomedImage) return;
      e.preventDefault();
      const step = 0.15;
      const delta = e.deltaY;
      setZoomScale((prev) => {
        const next = prev + (delta < 0 ? step : -step);
        return Math.min(5.0, Math.max(1.0, next));
      });
    };

    const viewport = zoomViewportRef.current;
    if (viewport) {
      viewport.addEventListener('wheel', handleWheelZoom, { passive: false });
    }
    return () => {
      if (viewport) {
        viewport.removeEventListener('wheel', handleWheelZoom);
      }
    };
  }, [zoomedImage]);

  return (
    <div
      ref={sectionRef}
      id="services-section"
      data-crosshair-theme="dark"
      className="relative w-full h-svh min-h-[560px] overflow-hidden bg-black select-none z-20"
    >
      {/* 1. Background Video Layer */}
      <video
        ref={videoRef}
        src="https://cdn.jiro.build/EstayMart/All%20Images/services%20bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        onLoadedMetadata={handleVideoLoaded}
        onPlay={handleVideoLoaded}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* 2. Desktop Card Layout (lg and above) */}
      <div className="hidden lg:flex absolute inset-0 w-full h-full z-10">
        {SERVICES_DATA.map((card, idx) => {
          const isActive = activeIndex === idx;

          // Alternate unfolding origins (0: Top, 1: Bottom, 2: Top, 3: Bottom)
          const originYValue = idx % 2 === 0 ? 0 : 1;
          const initialY = idx % 2 === 0 ? -50 : 50;

          return (
            <motion.div
              key={card.id}
              initial={{ scaleY: 0, y: initialY, opacity: 0 }}
              animate={isInView ? { scaleY: 1, y: 0, opacity: 1 } : { scaleY: 0, y: initialY, opacity: 0 }}
              transition={{
                duration: 1.0,
                ease: [0.16, 1, 0.3, 1], // Custom ultra-smooth easeOutExpo
                delay: 0.3 + idx * 0.15,
              }}
              style={{
                transformOrigin: originYValue === 0 ? 'top center' : 'bottom center',
              }}
              onMouseEnter={(e) => {
                setActiveIndex(idx);
                handleMouseLeave(e); // Reset coordinate center initially
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={`relative flex-1 h-full overflow-hidden ${
                idx < SERVICES_DATA.length - 1 ? 'border-r-2 border-white' : ''
              }`}
            >
              {/* Card Background Image (Visible and animated only when active/hovered) */}
              <div
                className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  backgroundImage: `url(${card.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'scale(1.2)' : 'scale(1.0)',
                  transformOrigin: isActive ? 'var(--ox, 50%) var(--oy, 50%)' : 'center center',
                }}
              />

              {/* Ambient overlay ensuring legibility on video or background image */}
              <div
                className="absolute inset-0 w-full h-full transition-all duration-500"
                style={{
                  background: isActive
                    ? 'linear-gradient(to bottom, rgba(24, 24, 24, 0.15) 0%, rgba(24, 24, 24, 0.65) 100%)'
                    : 'rgba(24, 24, 24, 0.40)',
                }}
              />

              {/* Center Magnifying Glass Zoom Icon */}
              <AnimatePresence>
                {isActive && (
                  <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomedImage(card);
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-white/30 flex items-center justify-center bg-black/20 backdrop-blur-[3px] pointer-events-auto cursor-pointer hover:bg-white/10 hover:scale-110 active:scale-90 transition-[background-color,scale] z-40"
                    title="Explore image up close"
                  >
                    <ZoomIn className="w-10 h-10 text-white stroke-[1.25] animate-pulse" />
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Card Content Layer */}
              <div
                className="absolute inset-0 flex flex-col justify-between w-full h-full pointer-events-none z-30 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  padding: isActive ? '64px 32px' : '32px 32px 64px 32px',
                }}
              >
                {/* 1st layout: Active (Top Heading, Bottom Subheading) */}
                {isActive ? (
                  <>
                    <motion.h3
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      style={{
                        color: '#FFF',
                        fontFamily: 'var(--font-dm-sans), sans-serif',
                        fontSize: '42px',
                        fontStyle: 'normal',
                        fontWeight: 500,
                        lineHeight: '108%',
                        letterSpacing: '-1px',
                      }}
                      className="max-w-[90%]"
                    >
                      {card.heading}
                    </motion.h3>

                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      style={{
                        color: 'rgba(255, 255, 255, 0.80)',
                        fontFamily: 'var(--font-dm-sans), sans-serif',
                        fontSize: '20px',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: '30px',
                        letterSpacing: '-0.6px',
                      }}
                      className="max-w-[95%]"
                    >
                      {card.subheading}
                    </motion.p>
                  </>
                ) : (
                  /* 2nd layout: Inactive (Bottom Heading and Subheading spaced with gap) */
                  <div className="mt-auto flex flex-col gap-[24px]">
                    <h3
                      style={{
                        color: '#FFF',
                        fontFamily: 'var(--font-dm-sans), sans-serif',
                        fontSize: '42px',
                        fontStyle: 'normal',
                        fontWeight: 500,
                        lineHeight: '108%',
                        letterSpacing: '-1px',
                      }}
                      className="max-w-[90%]"
                    >
                      {card.heading}
                    </h3>
                    <p
                      style={{
                        color: 'rgba(255, 255, 255, 0.80)',
                        fontFamily: 'var(--font-dm-sans), sans-serif',
                        fontSize: '20px',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: '30px',
                        letterSpacing: '-0.6px',
                      }}
                      className="max-w-[95%]"
                    >
                      {card.subheading}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 3. Mobile/Tablet Responsive Touch Slider (under lg) */}
      <div className="flex lg:hidden absolute inset-0 w-full h-full flex-col z-10">
        {/* Slider viewport */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex-1 flex overflow-x-auto snap-x snap-mandatory scrollbar-none w-full h-full"
          style={{ scrollbarWidth: 'none' }}
        >
          {SERVICES_DATA.map((card, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={card.id + '-mobile'}
                onClick={() => slideTo(idx)}
                className="relative min-w-[85vw] sm:min-w-[65vw] h-full snap-center flex-shrink-0 overflow-hidden border-r border-white/20 cursor-pointer"
              >
                {/* Background image zooms and pans slightly on mobile active card */}
                <div
                  className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    backgroundImage: `url(${card.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: isActive ? 1 : 0.15, // keep a subtle preview trace for beautiful looks
                    transform: isActive ? 'scale(1.15)' : 'scale(1.0)',
                  }}
                />

                {/* Mobile overlay */}
                <div
                  className="absolute inset-0 w-full h-full transition-all duration-500"
                  style={{
                    background: isActive
                      ? 'linear-gradient(to bottom, rgba(24, 24, 24, 0.2) 0%, rgba(24, 24, 24, 0.7) 100%)'
                      : 'rgba(24, 24, 24, 0.55)',
                  }}
                />

                {/* Mobile Active Center Icon */}
                {isActive && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomedImage(card);
                    }}
                    aria-label={`Explore ${card.heading} up close`}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/30 flex items-center justify-center bg-black/20 backdrop-blur-[2px] pointer-events-auto cursor-pointer hover:bg-white/10 hover:scale-110 active:scale-95 transition-all z-40"
                  >
                    <ZoomIn className="w-6 h-6 text-white stroke-[1.5]" />
                  </button>
                )}

                {/* Mobile Card Typography with tablet and mobile text size optimizations */}
                <div
                  className="absolute inset-0 flex flex-col justify-between w-full h-full p-[48px_24px_56px_24px] sm:p-[64px_32px] pointer-events-none z-30 transition-all duration-500"
                >
                  {isActive ? (
                    <>
                      <h3
                        style={{
                          fontFamily: 'var(--font-dm-sans), sans-serif',
                          lineHeight: '110%',
                          letterSpacing: '-0.5px',
                        }}
                        className="text-white text-[28px] sm:text-[32px] font-medium max-w-[90%]"
                      >
                        {card.heading}
                      </h3>

                      <p
                        style={{
                          color: 'rgba(255, 255, 255, 0.85)',
                          fontFamily: 'var(--font-dm-sans), sans-serif',
                          lineHeight: '140%',
                          letterSpacing: '-0.3px',
                        }}
                        className="text-[15px] sm:text-[17px] font-normal max-w-[95%]"
                      >
                        {card.subheading}
                      </p>
                    </>
                  ) : (
                    <div className="mt-auto flex flex-col gap-4">
                      <h3
                        style={{
                          fontFamily: 'var(--font-dm-sans), sans-serif',
                          lineHeight: '110%',
                          letterSpacing: '-0.5px',
                        }}
                        className="text-white text-[28px] sm:text-[32px] font-medium max-w-[90%]"
                      >
                        {card.heading}
                      </h3>
                      <p
                        style={{
                          color: 'rgba(255, 255, 255, 0.75)',
                          fontFamily: 'var(--font-dm-sans), sans-serif',
                          lineHeight: '140%',
                          letterSpacing: '-0.3px',
                        }}
                        className="text-[15px] sm:text-[17px] font-normal max-w-[95%]"
                      >
                        {card.subheading}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile controls & indicator bullets */}
        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-between px-6 z-40 pointer-events-none">
          {/* Left Arrow */}
          <button
            onClick={slidePrev}
            aria-label="Previous service"
            disabled={activeIndex === 0}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-black/40 backdrop-blur-md text-white disabled:opacity-30 disabled:pointer-events-none pointer-events-auto hover:bg-white/10 active:scale-95 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2.5 pointer-events-auto">
            {SERVICES_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => slideTo(idx)}
                aria-label={`Go to service ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={slideNext}
            aria-label="Next service"
            disabled={activeIndex === SERVICES_DATA.length - 1}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-black/40 backdrop-blur-md text-white disabled:opacity-30 disabled:pointer-events-none pointer-events-auto hover:bg-white/10 active:scale-95 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 4. Interactive Map-Style Zoom & Pan Image Explorer Overlay.
          Portaled to <body> so later sections (higher z-index) can't paint over it.
          isInView is false during SSR/hydration, so document is only touched on the client. */}
      {isInView && createPortal(<AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-crosshair-theme="dark"
            className="fixed inset-0 w-full h-full bg-black/90 backdrop-blur-xl z-[70] flex flex-col justify-between overflow-hidden"
          >
            {/* Top Bar with title & close button */}
            <div className="p-6 flex items-center justify-between border-b border-white/10 bg-black/30 backdrop-blur-md z-30">
              <div>
                <span className="text-[10px] sm:text-xs font-mono tracking-widest text-white/40 uppercase">Services • Explorer</span>
                <h4 className="text-white text-base sm:text-lg font-medium tracking-tight font-sans mt-0.5">{zoomedImage.heading}</h4>
              </div>

              <button
                onClick={closeZoom}
                aria-label="Close explorer"
                className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer active:scale-95 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Interactive Pan/Zoom Viewport */}
            <div
              ref={zoomViewportRef}
              className={`flex-1 w-full h-full relative flex items-center justify-center overflow-hidden ${
                isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              onMouseDown={() => setIsGrabbing(true)}
              onMouseUp={() => setIsGrabbing(false)}
              onTouchStart={() => setIsGrabbing(true)}
              onTouchEnd={() => setIsGrabbing(false)}
            >
              {/* Dynamic instruction badge */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full border border-white/10 bg-black/60 backdrop-blur-md text-[10px] sm:text-xs text-white/70 font-mono flex items-center gap-2 pointer-events-none select-none z-20">
                <span>🖱️ Drag to pan</span>
                <span className="text-white/30">•</span>
                <span>📜 Scroll to zoom</span>
              </div>

              {/* High-Resolution interactive canvas image */}
              <motion.div
                key={resetKey}
                drag
                dragConstraints={false}
                dragElastic={0.1}
                dragMomentum={true}
                className="relative"
              >
                <motion.img
                  src={zoomedImage.image}
                  alt={zoomedImage.heading}
                  draggable="false"
                  style={{ scale: zoomScale }}
                  className="max-w-[85vw] max-h-[70vh] object-contain select-none pointer-events-none transition-transform duration-150 ease-out"
                />
              </motion.div>
            </div>

            {/* Bottom Controls Panel */}
            <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-md z-30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-white/50">Current Zoom:</span>
                <span className="text-xs font-mono text-white font-medium bg-white/10 px-2 py-1 rounded">
                  {Math.round(zoomScale * 100)}%
                </span>
              </div>

              {/* Map controls (+ / - / Reset) */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setZoomScale((prev) => Math.max(1.0, prev - 0.25))}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white cursor-pointer active:scale-95 transition-all"
                  title="Zoom Out"
                >
                  <Minus className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setZoomScale((prev) => Math.min(5.0, prev + 0.25))}
                  className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white cursor-pointer active:scale-95 transition-all"
                  title="Zoom In"
                >
                  <Plus className="w-5 h-5" />
                </button>

                <button
                  onClick={() => {
                    setZoomScale(1.5);
                    setResetKey((prev) => prev + 1);
                  }}
                  className="px-4 h-10 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center gap-1.5 text-white text-xs font-mono cursor-pointer active:scale-95 transition-all"
                  title="Reset Position & Zoom"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Reset View</span>
                </button>
              </div>

              <div className="hidden sm:block">
                <span className="text-[11px] font-mono text-white/40">Double click or pinch on screens to explore details</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </div>
  );
}
