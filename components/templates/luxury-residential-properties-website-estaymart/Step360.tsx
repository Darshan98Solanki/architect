'use client';

import * as React from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useInView } from "framer-motion";
import { Sofa, Bed, ChefHat, Bath, Landmark, ChevronLeft, ChevronRight, Compass, ChevronDown, Hand } from 'lucide-react';

// Room database matching the premium aesthetic
const ROOMS = [
  {
    id: 'living-room',
    name: 'Living Room',
    label: 'Modern Living',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=80',
    icon: Sofa,
    desc: 'Bespoke lounge space featuring sustainable oak and floor-to-ceiling panoramic glass.'
  },
  {
    id: 'bedroom',
    name: 'Master Suite',
    label: 'Sanctuary of Rest',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80',
    icon: Bed,
    desc: 'A calm, minimal retreat integrated with automated circadian lighting and natural fiber textiles.'
  },
  {
    id: 'kitchen',
    name: 'Chef Kitchen',
    label: 'Culinary Craft',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=2400&q=80',
    icon: ChefHat,
    desc: 'Equipped with premium energy-efficient appliances, recycled marble countertops, and zero-VOC materials.'
  },
  {
    id: 'bathroom',
    name: 'Wellness Bath',
    label: 'Sensory Spa',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=2400&q=80',
    icon: Bath,
    desc: 'Rain shower enclave accented with local volcanic stone and water-filtration fixtures.'
  },
  {
    id: 'floorplan',
    name: 'Sustainable Villa',
    label: 'Architectural Blueprint',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2400&q=80',
    icon: Landmark,
    desc: 'The master architecture showing high insulation values, solar harvesting vectors, and green roofing.'
  }
];

// Rolling Text effect for premium buttons
const firstLineVariants = {
  initial: (index: number) => ({
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.015,
    }
  }),
  hover: (index: number) => ({
    y: "100%",
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.015,
    }
  })
};

const secondLineVariants = {
  initial: (index: number) => ({
    y: "-100%",
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.015,
    }
  }),
  hover: (index: number) => ({
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.6, 0.01, -0.05, 0.9] as [number, number, number, number],
      delay: index * 0.015,
    }
  })
};

function RollingText({ text, style, className }: { text: string; style?: React.CSSProperties; className?: string }) {
  const letters = text.split("");
  return (
    <span className={`relative inline-flex overflow-hidden ${className || ""}`}>
      <span className="invisible select-none" aria-hidden="true">{text}</span>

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

export default function Step360() {
  const [activeRoomIndex, setActiveRoomIndex] = React.useState(0);
  const activeRoom = ROOMS[activeRoomIndex];

  // Dragging and custom cursor tracking
  const viewerRef = React.useRef<HTMLDivElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  // Motion Value for panning
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Wrap function to seamless loop a value within min and max
  const wrap = (val: number, min: number, max: number) => {
    const range = max - min;
    return ((((val - min) % range) + range) % range) + min;
  };

  // Wrapped X value to implement continuous infinite scrolling
  const wrappedX = useTransform(x, (latest) => {
    if (!viewerRef.current) return latest;
    const width = viewerRef.current.offsetWidth;
    if (width <= 0) return latest;
    return wrap(latest, -width, width);
  });

  // Calculate dynamic indicator shift (link to wrapped horizontal pan position)
  const indicatorX = useTransform(wrappedX, (latestWrapped) => {
    if (!viewerRef.current) return 0;
    const width = viewerRef.current.offsetWidth;
    if (width <= 0) return 0;
    return (-latestWrapped / width) * 28;
  });

  // Keep track of cursor coordinates for customized floating badge (desktop-only)
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const [isHoveredViewer, setIsHoveredViewer] = React.useState(false);

  // Section inView animations
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.01 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!viewerRef.current) return;
    const rect = viewerRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Switch rooms
  const handleSelectRoom = (index: number) => {
    // Reset pan coordinate to center on switch for aesthetic cleanliness
    x.set(0);
    y.set(0);
    setActiveRoomIndex(index);
  };

  const handlePrevRoom = () => {
    const nextIndex = activeRoomIndex === 0 ? ROOMS.length - 1 : activeRoomIndex - 1;
    handleSelectRoom(nextIndex);
  };

  const handleNextRoom = () => {
    const nextIndex = activeRoomIndex === ROOMS.length - 1 ? 0 : activeRoomIndex + 1;
    handleSelectRoom(nextIndex);
  };

  // Click arrow navigation to pan left/right
  const handlePanLeft = () => {
    const currentX = x.get();
    motionValueAnimate(currentX + 250);
  };

  const handlePanRight = () => {
    const currentX = x.get();
    motionValueAnimate(currentX - 250);
  };

  // Framer-motion custom animate fallback for springy arrow actions
  const motionValueAnimate = (targetVal: number) => {
    if (!viewerRef.current) {
      x.set(targetVal);
      return;
    }
    const width = viewerRef.current.offsetWidth;
    if (width <= 0) {
      x.set(targetVal);
      return;
    }
    // Wrap targetVal to keep the range clean
    const wrappedVal = wrap(targetVal, -width, width);
    x.set(wrappedVal);
  };

  return (
    <section
      id="step360-section"
      ref={sectionRef}
      className="relative z-40 w-full min-h-screen overflow-hidden bg-[#181818] text-white pt-12 pb-0 px-4 md:px-12 lg:px-16 flex flex-col justify-between select-none shadow-sm"
    >
      {/* BACKGROUND ACCENT LIGHT */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#322720]/20 to-transparent blur-[120px] pointer-events-none" />

      {/* TOP HEADER AREA */}
      <div className="relative w-full max-w-[1200px] mx-auto flex flex-col items-center text-center z-10 mb-3 lg:mb-4">
        <motion.span
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{
            color: 'rgba(255, 255, 255, 0.70)',
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 'clamp(14px, 1.5vw, 24px)',
            letterSpacing: '-0.6px',
          }}
          className="text-center font-normal"
        >
          05/ Luxury home experience
        </motion.span>

        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{
            color: '#ffffff',
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 'clamp(32px, 5.5vw, 64px)',
            lineHeight: '108%',
            letterSpacing: '-1px',
          }}
          className="text-center font-medium tracking-wider mb-4"
        >
          Step inside your future home
        </motion.h2>

        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          style={{
            color: 'rgba(255, 255, 255, 0.80)',
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 'clamp(14px, 1.5vw, 18px)',
            lineHeight: '26px',
            letterSpacing: '-0.6px',
          }}
          className="max-w-2xl text-center font-normal"
        >
          Explore every detail of our luxury homes — walk through beautifully designed spaces, timeless materials, and thoughtful interiors from the comfort of your home.
        </motion.p>
      </div>

      {/* MAIN VIEWPORT AND CONTROLS CONTAINER */}
      <div className="relative w-screen left-1/2 -translate-x-1/2 flex-grow flex items-center justify-center z-10 my-1 md:my-2">

        {/* INTERACTIVE PANORAMA VIEWER */}
        <div
          id="panoramic-viewer-container"
          ref={viewerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHoveredViewer(true)}
          onMouseLeave={() => {
            setIsHoveredViewer(false);
            setIsDragging(false);
          }}
          style={{
            clipPath: 'url(#panoramic-clip)',
            filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.95))'
          }}
          className="relative w-full h-[620px] md:h-[780px] lg:h-[86vh] lg:max-h-[880px] bg-[#181818] cursor-grab active:cursor-grabbing"
        >
          {/* VIRTUAL 360 PANNING IMAGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoom.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
            >
              <motion.div
                ref={imageRef}
                style={{ x: wrappedX, y }}
                drag="x"
                dragConstraints={{ left: -999999, right: 999999 }}
                dragElastic={0.12}
                dragTransition={{ bounceStiffness: 400, bounceDamping: 24 }}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => setIsDragging(false)}
                className="absolute w-[300%] h-full flex pointer-events-auto left-[-100%] top-0"
              >
                {/* 3 identical images side-by-side for seamless endless panorama simulation */}
                {/* Left image mirrored horizontally to make seam with middle image mathematically perfect */}
                <div className="w-1/3 h-full relative flex-shrink-0" style={{ transform: 'scaleX(-1)' }}>
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
                </div>

                {/* Middle image normal */}
                <div className="w-1/3 h-full relative flex-shrink-0">
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
                </div>

                {/* Right image mirrored horizontally to make seam with middle image mathematically perfect */}
                <div className="w-1/3 h-full relative flex-shrink-0" style={{ transform: 'scaleX(-1)' }}>
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.name}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* BOTTOM HORIZONTAL DRAG SWIPE GUIDE */}
          <div className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[240px] md:max-w-[340px] flex items-center justify-between z-20 pointer-events-none select-none">
            {/* Left side: Arrow and gradient line */}
            <div className="flex-1 flex items-center">
              <ChevronLeft className="w-4 h-4 text-white/50 -mr-1" />
              <div className="flex-grow h-[1px] bg-gradient-to-r from-transparent via-white/10 to-white/60" />
            </div>

            {/* Central pulsing circle with moving Hand icon */}
            <div className="w-10 h-10 rounded-full border border-white/35 bg-black/40 backdrop-blur-sm flex items-center justify-center mx-3 shadow-lg">
              <motion.div
                animate={{
                  x: [-5, 5, -5]
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="flex items-center justify-center"
              >
                <Hand className="w-4.5 h-4.5 text-white drop-shadow-md" />
              </motion.div>
            </div>

            {/* Right side: Gradient line and Arrow */}
            <div className="flex-1 flex items-center">
              <div className="flex-grow h-[1px] bg-gradient-to-r from-white/60 via-white/10 to-transparent" />
              <ChevronRight className="w-4 h-4 text-white/50 -ml-1" />
            </div>
          </div>

          {/* CORNER COMPASS EMBLEM */}
          <div className="absolute bottom-6 left-6 md:left-12 lg:left-16 z-20 pointer-events-none select-none flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-black/40 border border-white/10 flex items-center justify-center backdrop-blur-sm">
              <Compass className="w-3.5 h-3.5 text-neutral-400" />
            </div>
            <span
              style={{ fontFamily: '"DM Sans", sans-serif' }}
              className="text-xs md:text-sm lg:text-base tracking-widest text-neutral-400 uppercase font-medium"
            >
              360° IMMERSION
            </span>
          </div>
        </div>

        {/* RIGHT FLOATING GLASS ROOM SELECTOR PANEL (Placed absolute outside of clipped viewer for perfect overlap) */}
        <div className="absolute right-6 md:right-12 lg:right-16 top-1/2 -translate-y-1/2 z-20">
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="backdrop-blur-xl bg-black/35 border border-white/10 p-2 flex flex-col items-center gap-2.5 rounded-[28px] shadow-2xl"
          >
            {ROOMS.map((room, idx) => {
              const IconComponent = room.icon;
              const isActive = idx === activeRoomIndex;
              return (
                <button
                  key={room.id}
                  onClick={() => handleSelectRoom(idx)}
                  className="group/btn relative flex items-center justify-center w-9.5 h-9.5 rounded-full cursor-pointer transition-all duration-300 border border-white/10 hover:border-white/20 active:scale-95"
                  style={{
                    background: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.05)',
                    color: isActive ? '#2563eb' : 'rgba(255, 255, 255, 0.8)'
                  }}
                >
                  {/* Hover text label (Left tooltip) */}
                  <div
                    style={{ fontFamily: '"DM Sans", sans-serif' }}
                    className="absolute right-[130%] top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/85 backdrop-blur-md border border-white/10 text-xs md:text-sm lg:text-base px-3 py-1.5 rounded-lg opacity-0 group-hover/btn:opacity-100 translate-x-2 group-hover/btn:translate-x-0 transition-all duration-200 pointer-events-none select-none font-medium text-white shadow-xl"
                  >
                    {room.name}
                  </div>

                  <IconComponent className="w-4 h-4" />
                </button>
              );
            })}

            {/* Down Chevron Button */}
            <button
              onClick={handleNextRoom}
              className="flex items-center justify-center w-9.5 h-9.5 rounded-full cursor-pointer bg-black/50 hover:bg-black/75 transition-all duration-300 border border-white/5 active:scale-95"
              aria-label="Next Room"
            >
              <ChevronDown className="w-4 h-4 text-white" />
            </button>
          </motion.div>
        </div>

      </div>

      {/* SVG Responsive Panoramic Clip Path */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <clipPath id="panoramic-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.08 Q 0.5,0.18 1,0.08 L 1,0.92 Q 0.5,0.82 0,0.92 Z" />
          </clipPath>
        </defs>
      </svg>
    </section>
  );
}
