"use client"

import { useState } from "react"
import { Menu, X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <Image
              src="/images/javamint.jpeg"
              alt="JAVMINT Logo"
              width={50}
              height={50}
              className="rounded-full"
            />
            <span className="text-2xl font-bold text-primary">JAVMINT</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#beranda" className="text-foreground hover:text-primary transition-colors">
              Beranda
            </a>
            <a href="#produk" className="text-foreground hover:text-primary transition-colors">
              Produk
            </a>
            <a href="#tentang" className="text-foreground hover:text-primary transition-colors">
              Tentang Kami
            </a>
            <a href="#kontak" className="text-foreground hover:text-primary transition-colors">
              Kontak
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Belanja Sekarang</Button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border">
          <div className="px-4 py-4 space-y-3">
            <a href="#beranda" className="block text-foreground hover:text-primary transition-colors">
              Beranda
            </a>
            <a href="#produk" className="block text-foreground hover:text-primary transition-colors">
              Produk
            </a>
            <a href="#tentang" className="block text-foreground hover:text-primary transition-colors">
              Tentang Kami
            </a>
            <a href="#kontak" className="block text-foreground hover:text-primary transition-colors">
              Kontak
            </a>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Belanja Sekarang</Button>
          </div>
        </div>
      )}
    </nav>
  )
}
