"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeSheet = () => setIsOpen(false)

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
          Handcraft
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/products"
            className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)] transition-colors"
          >
            Productos
          </Link>
          <Link
            href="/stories"
            className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)] transition-colors"
          >
            Historias
          </Link>
          <Link
            href="/contact"
            className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)] transition-colors"
          >
            Contacto
          </Link>
          <Link href="/login">
            <Button variant="outline" className="btn-hover bg-transparent">
              Iniciar Sesión
            </Button>
          </Link>
          <Link href="/register">
            <Button className="btn-hover">Comenzar</Button>
          </Link>
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col space-y-6 mt-6">
              <Link
                href="/products"
                className="text-lg font-[family-name:var(--font-dm-sans)] hover:text-primary transition-colors"
                onClick={closeSheet}
              >
                Productos
              </Link>
              <Link
                href="/stories"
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
                <Link href="/login" onClick={closeSheet}>
                  <Button variant="outline" className="w-full btn-hover bg-transparent">
                    Iniciar Sesión
                  </Button>
                </Link>
                <Link href="/register" onClick={closeSheet}>
                  <Button className="w-full btn-hover">Comenzar</Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
