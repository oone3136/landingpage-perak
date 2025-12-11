"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Award, Truck } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="beranda" className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
              <span className="text-primary text-sm font-medium">✨ Premium Silver Collection</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance">
              <span className="text-foreground">Investasi</span>
              <br />
              <span className="text-primary">Perak Murni</span>
              <br />
              <span className="text-foreground">Berkualitas</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              JAVMINT menyediakan koleksi perak murni berkualitas tinggi dengan sertifikat keaslian. Investasi cerdas
              untuk masa depan Anda.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-lg px-8">
                Lihat Koleksi
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-secondary gap-2 text-lg px-8 bg-transparent"
              >
                Hubungi Kami
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">100%</p>
                  <p className="text-xs text-muted-foreground">Asli</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Bersertifikat</p>
                  <p className="text-xs text-muted-foreground">Resmi</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Gratis</p>
                  <p className="text-xs text-muted-foreground">Ongkir</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
              <Image
                src="/images/javamint.jpeg"
                alt="JAVMINT Logo"
                fill
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
