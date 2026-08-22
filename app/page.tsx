"use client";

import Header from "@/components/templates/luxury-residential-properties-website-estaymart/Header";
import Aboutus from "@/components/templates/luxury-residential-properties-website-estaymart/AboutUs";
import Catalog from "@/components/templates/luxury-residential-properties-website-estaymart/Catalog";
import Services from "@/components/templates/luxury-residential-properties-website-estaymart/Services";
import Bookproperty from "@/components/templates/luxury-residential-properties-website-estaymart/BookProperty";
import Step360 from "@/components/templates/luxury-residential-properties-website-estaymart/Step360";
import Contact from "@/components/templates/luxury-residential-properties-website-estaymart/Contact";
import Footer from "@/components/templates/luxury-residential-properties-website-estaymart/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Aboutus />
      <Catalog />
      <Services />
      <Bookproperty />
      <Step360 />
      <Contact />
      <Footer />
    </main>
  );
}
