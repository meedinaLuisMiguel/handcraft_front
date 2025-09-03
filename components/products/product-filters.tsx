"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export function ProductFilters() {
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const categories = [
    { id: "ceramics", label: "Ceramics", count: 45 },
    { id: "miyuki", label: "Miyuki Beadwork", count: 32 },
    { id: "jewelry", label: "Jewelry", count: 28 },
    { id: "textiles", label: "Textiles", count: 19 },
    { id: "woodwork", label: "Woodwork", count: 15 },
    { id: "glasswork", label: "Glasswork", count: 12 },
  ]

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId])
    } else {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    }
  }

  return (
    <div className="space-y-6">
      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
              />
              <Label
                htmlFor={category.id}
                className="flex-1 text-sm font-[family-name:var(--font-dm-sans)] cursor-pointer"
              >
                {category.label}
              </Label>
              <span className="text-xs text-muted-foreground">({category.count})</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Price Range</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Slider value={priceRange} onValueChange={setPriceRange} max={500} min={0} step={10} className="w-full" />
            <div className="flex justify-between text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Artisan Location */}
      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Artisan Location</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["United States", "Japan", "Mexico", "Italy", "India"].map((location) => (
            <div key={location} className="flex items-center space-x-2">
              <Checkbox id={location} />
              <Label htmlFor={location} className="text-sm font-[family-name:var(--font-dm-sans)] cursor-pointer">
                {location}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
