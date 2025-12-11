"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Silver Bar 100g",
    price: "Rp 1.250.000",
    image: "/WhatsApp Image 2025-12-10 at 16.26.33.jpeg",
    rating: 5,
    badge: "Best Seller",
    purity: "999.9",
  },
  {
    id: 2,
    name: "Silver Coin 1oz",
    price: "Rp 450.000",
    image: "/WhatsApp Image 2025-12-10 at 16.26.34.jpeg",
    rating: 5,
    badge: "New",
    purity: "999",
  },
  {
    id: 3,
    name: "Silver Bar 500g",
    price: "Rp 6.100.000",
    image: "/WhatsApp Image 2025-12-10 at 16.26.35.jpeg",
    rating: 4,
    badge: null,
    purity: "999.9",
  },
  {
    id: 4,
    name: "Silver Bar 1kg",
    price: "Rp 12.000.000",
    image: "/WhatsApp Image 2025-12-10 at 16.27.15.jpeg",
    rating: 5,
    badge: "Premium",
    purity: "999.9",
  },
]

export function ProductsSection() {
  return (
    <section id="produk" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Koleksi <span className="text-primary">Perak</span> Kami
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pilihan perak murni berkualitas tinggi dengan berbagai ukuran dan berat untuk kebutuhan investasi Anda.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden"
            >
              <CardContent className="p-0">
                <div className="relative aspect-square bg-secondary/50 overflow-hidden">
                  {product.badge && (
                    <Badge className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground">
                      {product.badge}
                    </Badge>
                  )}
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < product.rating ? "fill-primary text-primary" : "text-muted"}`}
                      />
                    ))}
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">Kemurnian: {product.purity}</p>
                  <p className="text-xl font-bold text-primary">{product.price}</p>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Tambah ke Keranjang
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            Lihat Semua Produk
          </Button>
        </div>
      </div>
    </section>
  )
}
