"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 bg-yellow-500 rounded-lg">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-foreground">
            Elektro<span className="text-yellow-500">Orders</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="#uslugi"
            className="text-sm font-medium hover:text-yellow-500 transition-colors"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById("uslugi")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Usługi
          </Link>
          <Link href="#o-nas" className="text-sm font-medium hover:text-yellow-500 transition-colors">
            O nas
          </Link>
          <Link
            href="#dane-kontaktowe"
            className="text-sm font-medium hover:text-yellow-500 transition-colors"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById("dane-kontaktowe")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Kontakt
          </Link>
          <Button asChild className="bg-yellow-500 hover:bg-yellow-600 text-white">
            <Link
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Zamów usługę
            </Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b md:hidden">
            <nav className="flex flex-col space-y-4 p-4">
              <Link
                href="#uslugi"
                className="text-sm font-medium hover:text-yellow-500 transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("uslugi")?.scrollIntoView({ behavior: "smooth" })
                  setIsMenuOpen(false)
                }}
              >
                Usługi
              </Link>
              <Link href="#o-nas" className="text-sm font-medium hover:text-yellow-500 transition-colors">
                O nas
              </Link>
              <Link
                href="#dane-kontaktowe"
                className="text-sm font-medium hover:text-yellow-500 transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("dane-kontaktowe")?.scrollIntoView({ behavior: "smooth" })
                  setIsMenuOpen(false)
                }}
              >
                Kontakt
              </Link>
              <Button asChild className="bg-yellow-500 hover:bg-yellow-600 text-white w-full">
                <Link
                  href="#kontakt"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
                    setIsMenuOpen(false)
                  }}
                >
                  Zamów usługę
                </Link>
              </Button>
            </nav>
          </div>
        )}

        {/* Phone and Working Hours */}
        <div className="flex items-center space-x-4">
          <p className="text-sm text-slate-500">Pon-Pt: 9:00-17:00, Awarie 24/7</p>
          <Link href="tel:+1234567890" className="text-sm font-medium hover:text-yellow-500 transition-colors">
            +123 456 7890
          </Link>
        </div>
      </div>
    </header>
  )
}
