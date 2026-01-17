"use client"

import { Button } from "@/components/ui/button"
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

const VintedIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
  </svg>
)

const WallapopIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l8 4V17c0 4.52-3.13 8.75-7 9.92V4.18z" />
  </svg>
)

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.04-.1z" />
  </svg>
)

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center animated-gradient">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
          <p className="text-foreground font-medium">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <ThemeToggle />

      <div className="min-h-screen flex flex-col items-center justify-center animated-gradient px-4 sm:px-6 py-8 sm:py-12 page-load-animation relative overflow-hidden">
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center gap-8 sm:gap-12 relative z-10 bg-card/40 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl border border-border/50">
          <div className="w-40 sm:w-48 md:w-64 animate-fade-in-up floating">
            <Image
              src="/images/new-project-removebg-preview.png"
              alt="Kicks Madrid Logo"
              width={300}
              height={300}
              className="w-full h-auto drop-shadow-2xl"
              priority
            />
          </div>

          <div className="text-center space-y-3 sm:space-y-4 animate-fade-in-up [animation-delay:200ms]">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-balance tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Tu estilo empieza en los pies.
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground text-pretty font-medium">
              Pocas unidades. Mucha actitud.
            </p>
          </div>

          <div className="w-full animate-fade-in-up [animation-delay:400ms]">
            <Button
              asChild
              size="lg"
              className="w-full text-xl sm:text-2xl md:text-3xl py-6 sm:py-8 md:py-10 font-bold bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary transition-all duration-500 hover:scale-105 shadow-2xl glow-effect border-2 border-primary/50"
            >
              <a href="https://kicksmadrid.shop" target="_blank" rel="noopener noreferrer">
                COMPRA YA
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 animate-fade-in-up [animation-delay:600ms]">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
              asChild
            >
              <a href="https://www.instagram.com/kicksmadrid/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
              asChild
            >
              <a href="https://www.tiktok.com/@kicksmadrid.shop" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <TikTokIcon />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
              asChild
            >
              <a href="https://www.youtube.com/@kicksmadrid" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
              asChild
            >
              <a href="https://x.com/kicksmadrid" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
              asChild
            >
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
              asChild
            >
              <a href="https://vinted.es" target="_blank" rel="noopener noreferrer" aria-label="Vinted">
                <VintedIcon />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
              asChild
            >
              <a href="https://wallapop.com" target="_blank" rel="noopener noreferrer" aria-label="Wallapop">
                <WallapopIcon />
              </a>
            </Button>
          </div>

          <div className="text-center animate-fade-in-up [animation-delay:800ms]">
            <a
              href="https://kicksmadrid.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 hover:text-foreground transition-colors text-base sm:text-lg font-semibold underline decoration-2 underline-offset-4 decoration-primary hover:decoration-accent"
            >
              {"kicksmadrid.shop"}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
