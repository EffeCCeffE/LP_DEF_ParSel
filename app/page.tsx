"use client"

import { SpatialBackground } from "@/components/spatial-background"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { ProductReveal } from "@/components/product-reveal"
import { HowItWorks } from "@/components/how-it-works"
import { BenefitsSection } from "@/components/benefits-section"
import { FinalCTA } from "@/components/final-cta"

export default function Home() {
  return (
    <main className="relative">
      {/* Persistent spatial background with parallax */}
      <SpatialBackground />
      
      {/* Content sections - each floats in spatial layers */}
      <div className="relative z-10">
        {/* Hero - Spatial intro with floating elements */}
        <HeroSection />
        
        {/* Problem space - darker, abstract chaos */}
        <ProblemSection />
        
        {/* Product reveal - Telegram mockup as glass panel */}
        <ProductReveal />
        
        {/* How it works - 3 floating depth-aligned cards */}
        <HowItWorks />
        
        {/* Benefits - alternating floating panels */}
        <BenefitsSection />
        
        {/* Final CTA - immersive void with glowing button */}
        <FinalCTA />
      </div>
    </main>
  )
}
