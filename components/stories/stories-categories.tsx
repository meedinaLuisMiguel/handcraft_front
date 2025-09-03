"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", label: "All Stories", count: 24 },
  { id: "artisan-profiles", label: "Artisan Profiles", count: 8 },
  { id: "craft-techniques", label: "Craft Techniques", count: 6 },
  { id: "cultural-heritage", label: "Cultural Heritage", count: 5 },
  { id: "behind-the-scenes", label: "Behind the Scenes", count: 3 },
  { id: "sustainability", label: "Sustainability", count: 2 },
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
