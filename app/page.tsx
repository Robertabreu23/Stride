"use client"

import { CartProvider } from "@/components/cart-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductGrid } from "@/components/product-grid"
import { CartDrawer } from "@/components/cart-drawer"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ProductGrid />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}
