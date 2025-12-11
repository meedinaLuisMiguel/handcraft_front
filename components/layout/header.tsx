"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeSheet = () => setIsOpen(false)

  return (
    <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[100] w-[95%] max-w-6xl">
      <div className="bg-card/80 backdrop-blur-md border border-border rounded-2xl shadow-lg px-6 py-3">
        <div className="flex items-center justify-between md:grid md:grid-cols-3 md:gap-8">
          {/* Left side - Navigation (Desktop) */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/productos"
              className="text-muted-foreground hover:text-primary font-[family-name:var(--font-dm-sans)] transition-colors font-medium"
            >
              Productos
            </Link>
            <Link
              href="/historyPage"
              className="text-muted-foreground hover:text-primary font-[family-name:var(--font-dm-sans)] transition-colors font-medium"
            >
              Historias
            </Link>
          </nav>

          {/* Center - Logo only, larger */}
          <div className="flex justify-center">
            <Link href="/" className="flex items-center group">
              <div className="relative w-20 h-20 transition-transform group-hover:scale-110">
                <Image src="/logo-handcraft.png" alt="Handcraft Logo" fill className="object-contain" />
              </div>
            </Link>
          </div>

          {/* Right side - Actions (Desktop) */}
          <div className="hidden md:flex items-center justify-end space-x-4">
            <Link
              href="/contact"
              className="text-muted-foreground hover:text-primary font-[family-name:var(--font-dm-sans)] transition-colors font-medium"
            >
              Contacto
            </Link>
            
            {/* CORRECCIÓN: Uso de asChild para evitar button dentro de a */}
            <Button variant="outline" className="btn-hover bg-transparent" asChild>
              <Link href="/login">
                Iniciar Sesión
              </Link>
            </Button>
            
            <Button className="btn-hover" asChild>
              <Link href="/registro">
                Comenzar
              </Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] z-[101]">
              <div className="flex flex-col space-y-6 mt-6">
                <Link
                  href="/productos"
                  className="text-lg font-[family-name:var(--font-dm-sans)] hover:text-primary transition-colors"
                  onClick={closeSheet}
                >
                  Productos
                </Link>
                <Link
                  href="/historyPage"
                  className="text-lg font-[family-name:var(--font-dm-sans)] hover:text-primary transition-colors"
                  onClick={closeSheet}
                >
                  Historias
                </Link>
                <Link
                  href="/contact"
                  className="text-lg font-[family-name:var(--font-dm-sans)] hover:text-primary transition-colors"
                  onClick={closeSheet}
                >
                  Contacto
                </Link>
                <div className="flex flex-col space-y-3 pt-4">
                  <Button variant="outline" className="w-full btn-hover bg-transparent" asChild onClick={closeSheet}>
                    <Link href="/login">
                      Iniciar Sesión
                    </Link>
                  </Button>
                  <Button className="w-full btn-hover" asChild onClick={closeSheet}>
                    <Link href="/registro">
                      Comenzar
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}