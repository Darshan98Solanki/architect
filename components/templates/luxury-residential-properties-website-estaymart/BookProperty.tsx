'use client';

import * as React from 'react';
import { motion, AnimatePresence, useInView } from "framer-motion";
import TechText from '@/components/TechText';
import { Sofa, Home as HomeIcon, Building2, Smartphone, Sun, Compass, Trees, Star, ShieldCheck } from 'lucide-react';

interface TabItem {
  id: string;
  label: string;
}

interface SpecItem {
  label: string;
  value: string;
}

interface FeatureRow {
  icon: React.ComponentType<{ className?: string }>;
  heading: string;
  subheading: string;
}

interface PropertyData {
  id: string;
  image: string;
  rating: string;
  title: string;
  heading: string;
  pricing: string;
  startingText: string;
  specs: SpecItem[];
  features: FeatureRow[];
}

const TABS: TabItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'residences', label: 'Residences' },
  { id: 'features', label: 'Features' },
  { id: 'location', label: 'Location' },
];

const PROPERTIES_DATA: Record<string, PropertyData> = {
  home: {
    id: 'home',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/card%20img%201.png',
    rating: '4.9 (8,839)',
    title: 'Luxury residence',
    heading: 'Modern villa with open spaces and natural light',
    pricing: '$2,450/night',
    startingText: 'Starting price',
    specs: [
      { label: 'Villa Area', value: '3200 sq ft' },
      { label: 'Bedrooms', value: '4' },
      { label: 'Bathroom', value: '3' },
      { label: 'Amenities', value: 'Premium' },
      { label: 'Outdoor Space', value: 'Private Garden' },
    ],
    features: [
      {
        icon: Sofa,
        heading: 'Hillside',
        subheading: 'Peaceful hillside setting with panoramic views',
      },
      {
        icon: HomeIcon,
        heading: 'Contemporary',
        subheading: 'Sleek architecture with natural materials',
      },
    ],
  },
  residences: {
    id: 'residences',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%202.png',
    rating: '4.8 (4,120)',
    title: 'Exclusive penthouse',
    heading: 'Panoramic sky residence with infinity edge views',
    pricing: '$3,800/night',
    startingText: 'Starting price',
    specs: [
      { label: 'Residence Area', value: '4500 sq ft' },
      { label: 'Bedrooms', value: '5' },
      { label: 'Bathroom', value: '4' },
      { label: 'Amenities', value: 'Ultra Luxury' },
      { label: 'Outdoor Space', value: 'Infinity Pool' },
    ],
    features: [
      {
        icon: Building2,
        heading: 'Skyline',
        subheading: 'Breathtaking floor-to-ceiling skyline views',
      },
      {
        icon: ShieldCheck,
        heading: 'Private Concierge',
        subheading: '24/7 dedicated service and custom requests',
      },
    ],
  },
  features: {
    id: 'features',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%203.png',
    rating: '4.95 (5,210)',
    title: 'Modernist design',
    heading: 'Sleek architectural details crafted for comfort',
    pricing: '$1,950/night',
    startingText: 'Starting price',
    specs: [
      { label: 'Total Area', value: '2800 sq ft' },
      { label: 'Bedrooms', value: '3' },
      { label: 'Bathroom', value: '3' },
      { label: 'Amenities', value: 'Eco-Friendly' },
      { label: 'Outdoor Space', value: 'Solar Pergola' },
    ],
    features: [
      {
        icon: Smartphone,
        heading: 'Smart Home',
        subheading: 'Fully integrated automation and voice control',
      },
      {
        icon: Sun,
        heading: 'Thermal Control',
        subheading: 'Geothermal climate control and air filtration',
      },
    ],
  },
  location: {
    id: 'location',
    image: 'https://cdn.jiro.build/EstayMart/All%20Images/catalog%20img%20img%204.png',
    rating: '4.9 (2,940)',
    title: 'Botanical sanctuary',
    heading: 'Tucked inside lush tropical private estate',
    pricing: '$2,100/night',
    startingText: 'Starting price',
    specs: [
      { label: 'Land Area', value: '1.2 Acres' },
      { label: 'Bedrooms', value: '3' },
      { label: 'Bathroom', value: '4' },
      { label: 'Amenities', value: 'Secluded' },
      { label: 'Outdoor Space', value: 'Koi Pond Garden' },
    ],
    features: [
      {
        icon: Compass,
        heading: 'Nature Trails',
        subheading: 'Direct access to private hiking and bike trails',
      },
      {
        icon: Trees,
        heading: 'Coastal Breeze',
        subheading: 'Refreshing winds with sound of ocean waves',
      },
    ],
  },
};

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

export default function BookProperty() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.01 });

  const [activeTab, setActiveTab] = React.useState<string>('home');
  // Long staggered delays only for the first reveal; tab switches should feel instant.
  const [tabSwitched, setTabSwitched] = React.useState(false);
  const d = (s: number) => (tabSwitched ? s * 0.15 : s);
  const activeData = PROPERTIES_DATA[activeTab] || PROPERTIES_DATA.home;

  const handleBookNow = () => {
    alert(`Thank you for booking our ${activeData.title}! One of our luxury representatives will contact you shortly.`);
  };

  const handleViewDetails = () => {
    alert(`Opening details for ${activeData.heading}...`);
  };

  // Outer container entry transition variants
  const sectionVariants = {
    hidden: { backgroundColor: '#E7E7EA' },
    visible: {
      backgroundColor: '#E7E7EA',
      transition: { duration: 0.6, ease: 'easeOut' as const }
    }
  };

  return (
    <motion.section
      ref={containerRef}
      id="book-property-section"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={sectionVariants}
      className="relative z-30 w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#E7E7EA] py-12 lg:py-[96px] px-4 md:px-12 lg:px-[48px] min-[1440px]:px-[64px] select-none shadow-sm"
    >
      {/* Top Row: Title and Heading */}
      <div className="w-full flex flex-col items-center gap-2 mb-6 lg:mb-0">
        <motion.span
          initial={{ y: -50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: -50, opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{
            color: '#322720',
            fontFamily: 'var(--font-dm-sans), sans-serif',
            fontSize: 'clamp(14px, 1.5vw, 24px)',
            letterSpacing: '-0.6px',
          }}
          className="text-center font-normal"
        >
          04/ Luxury homes layout pack
        </motion.span>

        <motion.h2
          initial={{ y: -50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: -50, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="w-full h-[clamp(60px,8vw,112px)] text-[#322720]"
        >
          {/* Canvas text is invisible to screen readers/SEO, so the real heading text stays in the DOM */}
          <span className="sr-only">Luxury residences</span>
          <div aria-hidden="true" className="w-full h-full">
            <TechText
              text="Luxury residences"
              fontSize={64}
              fontWeight={500}
              letterSpacing={0.02}
              color="#322720"
              accentColor="#322720"
              intro="metrics"
              introDuration={1.8}
            />
          </div>
        </motion.h2>
      </div>

      {/* Middle Row: Navigation Tabs */}
      <div className="w-full mx-auto my-6 lg:my-[2vh]">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="flex p-1.5 md:p-2 items-center gap-1 md:gap-1.5 rounded-xl md:rounded-[12px] bg-[#F9F9F9] shadow-inner"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setTabSwitched(true); }}
                className="relative flex-1 py-3 md:py-6 flex justify-center items-center gap-2 border-none cursor-pointer focus:outline-none transition-all rounded-lg select-none"
              >
                {/* Active Backdrop pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-white rounded-lg"
                    transition={{ type: 'spring', stiffness: 220, damping: 25 }}
                  />
                )}

                <span
                  style={{
                    color: '#322720',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(14px, 1.8vw, 24px)',
                    letterSpacing: '-0.6px',
                  }}
                  className={`relative z-10 text-center transition-all ${
                    isActive ? 'font-semibold opacity-100' : 'font-normal opacity-70 hover:opacity-100'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Row Layout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ y: 100, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
          exit={{ y: -40, opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: d(0.6) }}
          className="grid grid-cols-1 xl:grid-cols-2 p-5 items-stretch gap-6 xl:gap-10 w-full flex-grow rounded-[16px] bg-[#F9F9F9]"
        >
          {/* LEFT COLUMN: Image Card & Info Box Side-by-side */}
          <div className="flex flex-col md:flex-row items-stretch gap-[16px] min-w-0 bg-[#F9F9F9] rounded-xl md:rounded-[12px]">
            {/* Left Image Card */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: d(0.8) }}
              style={{
                backgroundImage: `url(${activeData.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              className="relative flex w-full md:w-1/2 md:max-w-[362px] h-[280px] md:h-[390px] p-4 justify-end items-start rounded-xl md:rounded-[12px] bg-neutral-200 shadow-sm overflow-hidden flex-shrink-0"
            >
              {/* Rating badge Overlay */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white select-none shadow-sm">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-medium font-sans">{activeData.rating}</span>
              </div>
            </motion.div>

            {/* Right Information Column */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: -30, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: d(1.0) }}
              className="flex-1 min-w-0 p-4 md:p-5 flex flex-col justify-between items-start self-stretch rounded-xl md:rounded-[12px] gap-6"
            >
              <div className="flex flex-col gap-3 self-stretch">
                <span
                  style={{
                    color: 'rgba(50, 39, 32, 0.70)',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(15px, 1.5vw, 20px)',
                    letterSpacing: '-0.6px',
                  }}
                  className="font-normal"
                >
                  {activeData.title}
                </span>

                <h3
                  style={{
                    color: '#322720',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(22px, 2.2vw, 28px)',
                    lineHeight: '115%',
                    letterSpacing: '-1px',
                  }}
                  className="font-medium self-stretch"
                >
                  {activeData.heading}
                </h3>
              </div>

              {/* View details action button */}
              <motion.button
                whileHover="hover"
                onClick={handleViewDetails}
                className="flex items-center gap-4 bg-transparent border-none text-left cursor-pointer hover:opacity-80 active:scale-95 transition-all p-0 mt-4 group"
              >
                <RollingText
                  text="View details"
                  style={{
                    color: '#322720',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(18px, 1.8vw, 22px)',
                    letterSpacing: '-0.6px',
                    fontWeight: 600,
                  }}
                />
                <img
                  src="https://cdn.jiro.build/EstayMart/SVG/arrow-right.svg"
                  alt="Arrow Right"
                  style={{ width: '28px', height: '28px' }}
                  className="object-contain group-hover:translate-x-1 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Specs & Features Side-by-side inside Right-Side block */}
          <div className="flex flex-col md:flex-row items-stretch gap-6 xl:gap-[32px] min-w-0">
            {/* Left box inside right side: Price and Spec Specs List */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: d(1.2) }}
              className="flex flex-col justify-between items-start flex-1 min-w-0 self-stretch rounded-xl md:rounded-[12px] bg-white p-6 gap-6 md:gap-0"
            >
              <div className="flex flex-col gap-2 self-stretch">
                <span
                  style={{
                    color: '#322720',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(32px, 3.5vw, 42px)',
                    lineHeight: '108%',
                    letterSpacing: '-1px',
                  }}
                  className="font-medium"
                >
                  {activeData.pricing}
                </span>
                <span
                  style={{
                    color: 'rgba(50, 39, 32, 0.70)',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(15px, 1.5vw, 20px)',
                    letterSpacing: '-0.6px',
                  }}
                  className="font-normal"
                >
                  {activeData.startingText}
                </span>
              </div>

              {/* Specs items vertical list */}
              <div className="flex flex-col gap-5 self-stretch w-full mt-6 md:mt-8">
                {activeData.specs.map((spec, index) => (
                  <div key={index} className="flex justify-between items-center gap-4 w-full">
                    <span
                      style={{
                        color: '#322720',
                        fontFamily: 'var(--font-dm-sans), sans-serif',
                        fontSize: 'clamp(14px, 1.5vw, 20px)',
                        letterSpacing: '-0.6px',
                      }}
                      className="font-medium"
                    >
                      {spec.label}
                    </span>
                    <span
                      style={{
                        color: 'rgba(50, 39, 32, 0.70)',
                        fontFamily: 'var(--font-dm-sans), sans-serif',
                        fontSize: 'clamp(14px, 1.5vw, 20px)',
                        letterSpacing: '-0.6px',
                      }}
                      className="text-right font-normal"
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right box inside right side: Icon rows & Book button */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: d(1.4) }}
              className="flex flex-col justify-between items-start flex-1 min-w-0 self-stretch rounded-xl md:rounded-[12px] bg-white p-6 gap-6"
            >
              {/* Features Rows container */}
              <div className="flex flex-col self-stretch w-full">
                {activeData.features.map((feature, index) => {
                  const IconComp = feature.icon;
                  return (
                    <React.Fragment key={index}>
                      {/* Feature Item row */}
                      <div className="flex items-start gap-4 md:gap-[20px] self-stretch">
                        <div className="w-10 h-10 rounded-xl bg-[#F7EFE9] flex items-center justify-center text-[#322720] flex-shrink-0 shadow-sm">
                          <IconComp className="w-5 h-5" />
                        </div>

                        <div className="flex flex-col gap-2 flex-grow">
                          <h4
                            style={{
                              color: '#322720',
                              fontFamily: 'var(--font-dm-sans), sans-serif',
                              fontSize: 'clamp(18px, 1.8vw, 24px)',
                              letterSpacing: '-0.6px',
                            }}
                            className="font-medium"
                          >
                            {feature.heading}
                          </h4>
                          <p
                            style={{
                              color: 'rgba(50, 39, 32, 0.70)',
                              fontFamily: 'var(--font-dm-sans), sans-serif',
                              fontSize: 'clamp(14px, 1.5vw, 20px)',
                              letterSpacing: '-0.6px',
                            }}
                            className="font-normal leading-relaxed"
                          >
                            {feature.subheading}
                          </p>
                        </div>
                      </div>

                      {/* Line divider between rows */}
                      {index < activeData.features.length - 1 && (
                        <div className="h-[1px] w-full bg-[#322720]/10 my-[32px]" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Book properties solid button */}
              <motion.button
                initial="initial"
                whileHover="hover"
                onClick={handleBookNow}
                className="flex py-3.5 px-[22px] justify-center items-center gap-[12px] self-stretch rounded-full bg-[#322720] hover:bg-[#4d3c32] text-white cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 shadow-md group mt-auto border-none w-full overflow-hidden"
              >
                <RollingText
                  text="Book now"
                  style={{
                    color: '#FFF',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 'clamp(16px, 1.8vw, 22px)',
                    letterSpacing: '-0.6px',
                    fontWeight: 600,
                  }}
                />
                <img
                  src="https://cdn.jiro.build/EstayMart/SVG/arrow-right.svg"
                  alt="Arrow Right"
                  style={{ width: '28px', height: '28px' }}
                  className="object-contain invert group-hover:translate-x-1 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
