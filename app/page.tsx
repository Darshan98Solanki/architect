"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import Crosshair from "@/components/Crosshair";
import Header from "@/components/templates/luxury-residential-properties-website-estaymart/Header";
import IntroReveal from "@/components/templates/luxury-residential-properties-website-estaymart/IntroReveal";
import Aboutus from "@/components/templates/luxury-residential-properties-website-estaymart/AboutUs";
import Catalog from "@/components/templates/luxury-residential-properties-website-estaymart/Catalog";
import Services from "@/components/templates/luxury-residential-properties-website-estaymart/Services";
import Bookproperty from "@/components/templates/luxury-residential-properties-website-estaymart/BookProperty";
import Step360 from "@/components/templates/luxury-residential-properties-website-estaymart/Step360";
import Contact from "@/components/templates/luxury-residential-properties-website-estaymart/Contact";
import Footer from "@/components/templates/luxury-residential-properties-website-estaymart/Footer";
import BuildStory from "@/components/templates/luxury-residential-properties-website-estaymart/BuildStory";
import Proof from "@/components/templates/luxury-residential-properties-website-estaymart/Proof";
import Projects from "@/components/templates/luxury-residential-properties-website-estaymart/Projects";
import Process from "@/components/templates/luxury-residential-properties-website-estaymart/Process";
import SiteNav from "@/components/templates/luxury-residential-properties-website-estaymart/SiteNav";

// Brand colours: espresso brown on light sections, warm cream on sections marked data-crosshair-theme="dark".
const CROSSHAIR_INK = { light: "#322720", dark: "#F7EFE9" };

// Owns its own state so a colour change re-renders only the crosshair, never the page.
function BrandCrosshair() {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");

  React.useEffect(() => {
    const last = { x: -1, y: -1 };
    const themeAt = (el: Element | null) =>
      el?.closest("[data-crosshair-theme]")?.getAttribute("data-crosshair-theme") === "dark" ? "dark" : "light";
    const onMove = (e: PointerEvent) => {
      last.x = e.clientX;
      last.y = e.clientY;
      setTheme(themeAt(e.target as Element)); // same value = no re-render
    };
    // Sections move under a still cursor while scrolling, so re-check what's under it.
    const onScroll = () => {
      if (last.x >= 0) setTheme(themeAt(document.elementFromPoint(last.x, last.y)));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <Crosshair color={CROSSHAIR_INK[theme]} opacity={theme === "dark" ? 0.5 : 0.45} smoothing={0.25} />;
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Page-wide cursor crosshair (React Bits) in brand colours */}
      <BrandCrosshair />
      {/* Fixed nav, shown on every section after the hero */}
      <SiteNav />
      <main className="min-h-screen">
        <IntroReveal>
          <Header />
        </IntroReveal>
        <Aboutus />
        <BuildStory />
        <Proof />
        <Catalog />
        <Services />
        <Projects />
        <Bookproperty />
        <Process />
        <Step360 />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  );
}
