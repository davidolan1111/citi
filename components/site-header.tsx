"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, MapPin, Globe, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full border-b">
      <div className="container mx-auto px-4">
        {/* Mobile Header */}
        <div className="flex items-center justify-between py-2 lg:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-6 w-6" />
            <span className="sr-only">Menu</span>
          </Button>

          <Link href="/" className="flex items-center">
            <Image
              src="https://www.citi.com/CBOL/IA/Angular/assets/citiredesign.svg"
              alt="Citi"
               width={60}
                  height={40}
              className="h-15 w-auto"
            />
          </Link>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-primary">
              Sign On
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "fixed inset-0 z-50 bg-white transform transition-transform duration-200 ease-in-out lg:hidden",
            isMenuOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b p-4">
            <Link href="/" className="flex items-center">
              <Image
                src="https://www.citi.com/CBOL/IA/Angular/assets/citiredesign.svg"
                alt="Citi"
                  width={60}
                  height={40}
                className="h-15 w-auto"
              />
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>
          <nav className="p-4">
            <ul className="space-y-4">
              <li>
                <Link href="#" className="text-lg font-medium text-primary">
                  Credit Cards →
                </Link>
              </li>
             
            
            </ul>
          </nav>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center">
                <Image
                  src="https://www.citi.com/CBOL/IA/Angular/assets/citiredesign.svg"
                  alt="Citi"
                  width={60}
                  height={40}
                  className="h-15 w-auto"
                />
              </Link>
              <div className="text-xs text-muted-foreground">
                FDIC-Insured - Backed by the full faith and credit of the U.S. Government
                <br />
                Citibank, N.A.
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link href="#" className="flex items-center gap-1 text-sm text-primary">
                <MapPin className="h-4 w-4" />
                ATM / BRANCH
              </Link>
              <Link href="#" className="flex items-center gap-1 text-sm text-primary">
                <Globe className="h-4 w-4" />
                UNITED STATES
              </Link>
            </div>
          </div>
          <nav className="flex items-center justify-between py-2">
            <div className="flex items-center gap-6">
              <Link href="#" className="text-sm font-medium text-primary">
                Credit Cards →
              </Link>
           
            </div>
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-primary">How can we help?</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
