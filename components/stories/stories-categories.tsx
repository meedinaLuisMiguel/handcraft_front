"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", label: "Todas las Historias", count: 24 },
  { id: "artisan-profiles", label: "Perfiles de Artesanos", count: 8 },
  { id: "craft-techniques", label: "Técnicas Artesanales", count: 6 },
  { id: "cultural-heritage", label: "Patrimonio Cultural", count: 5 },
  { id: "behind-the-scenes", label: "Detrás de Escena", count: 3 },
  { id: "sustainability", label: "Sostenibilidad", count: 2 },
]

export function StoriesCategories() {
  const [activeCategory, setActiveCategory] = useState("all")

  return (
    <section className="py-8 px-4 border-b border-border">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="font-[family-name:var(--font-dm-sans)]"
            >
              {category.label} ({category.count})
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
