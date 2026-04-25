"use client";

import { useState } from "react";
import useLenis from "@/hooks/useLenis";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import CollectionsGallery from "@/components/CollectionsGallery";
import DesignProcess from "@/components/DesignProcess";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);
  
  // Initialize Lenis smooth scroll site-wide
  useLenis();

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <CustomCursor />
      <ScrollProgress />
      
      {!loading && (
        <div style={{ opacity: 0, animation: "fadeIn 1s forwards" }}>
          <Navigation />
          
          <main>
            <HeroSection />
            <CollectionsGallery />
            <DesignProcess />
            <AboutSection />
            <ContactSection />
          </main>
          
          <Footer />
        </div>
      )}
      
      <style jsx global>{`
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}
