"use client"

import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

const features = [
  "Perak murni 999.9 dengan sertifikat keaslian",
  "Pengiriman aman dan diasuransikan",
  "Harga kompetitif sesuai pasar",
  "Layanan konsultasi investasi gratis",
  "Buyback guarantee dengan harga terbaik",
  "Pengemasan premium dan eksklusif",
]

export function AboutSection() {
  return (
    <section id="tentang" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-2xl" />
              <div className="relative bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-8 h-full flex items-center justify-center">
                <Image
                  src="/images/javamint.jpeg"
                  alt="JAVMINT Logo"
                  width={300}
                  height={300}
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Mengapa Memilih <span className="text-primary">JAVMINT</span>?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                JAVMINT adalah toko perak terpercaya di Indonesia yang berkomitmen menyediakan produk perak murni
                berkualitas tinggi. Dengan pengalaman bertahun-tahun dalam industri logam mulia, kami memastikan setiap
                produk yang kami jual memenuhi standar tertinggi.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Pelanggan Puas</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">5+</p>
                <p className="text-sm text-muted-foreground">Tahun Pengalaman</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Produk Asli</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
