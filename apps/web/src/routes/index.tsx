import { createFileRoute } from "@tanstack/react-router"

import { Hero } from "@/components/landing/hero"
import { Navbar } from "@/components/landing/navbar"
import { Product } from "@/components/landing/product"
import { Features } from "@/components/landing/features"
import { Testimonials } from "@/components/landing/testimonials"
import { Pricing } from "@/components/landing/pricing"
import { Faqs } from "@/components/landing/faqs"
import { Footer } from "@/components/landing/footer"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Locations } from "@/components/landing/locations"
import { Cta } from "@/components/landing/cta"
import { MobileBookBar } from "@/components/landing/mobile-book-bar"


export const Route = createFileRoute("/")({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        <Hero />
        <Locations />
        <Product />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Pricing />
        <Faqs />
        <Cta />
      </main>
      <Footer />
      <MobileBookBar />
    </div>
  )
}