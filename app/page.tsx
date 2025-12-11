import { MarbleBackground } from "../components/marble-background"
import { HeroSection } from "../components/hero-section"
import { ProductsSection } from "../components/products-section"
import { AboutSection } from "../components/about-section"
import { ContactSection } from "../components/contact-section"

import { Footer } from "../components/footer"
import { Navbar } from "../components/navbar"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Fixed 3D Background */}
      <div className="fixed inset-0 z-0">
        <MarbleBackground />
      </div>

      {/* Scrollable Content */}
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  )
}
