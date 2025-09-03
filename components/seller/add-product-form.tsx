"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, X } from "lucide-react"

export function AddProductForm() {
  const [images, setImages] = useState<string[]>([])
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    story: "",
    materials: "",
    dimensions: "",
    careInstructions: "",
    shippingTime: "",
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      // In a real app, you'd upload to a service like Vercel Blob
      const newImages = Array.from(files).map(() => "/placeholder.svg")
      setImages([...images, ...newImages])
    }
  }

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Product data:", formData)
    console.log("[v0] Images:", images)
    // TODO: Implement product creation
    alert("Product added successfully! (Demo mode)")
  }

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-space-grotesk)]">Add New Product</h1>
        <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
          Create a new listing for your handcrafted item
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Product Images */}
        <Card>
          <CardHeader>
            <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Product Images</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Product ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => removeImage(index)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
              <label className="aspect-square border-2 border-dashed border-muted-foreground/25 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-muted-foreground/50 transition-colors">
                <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                  Upload Image
                </span>
                <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-[family-name:var(--font-dm-sans)]">
                Product Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => updateFormData("name", e.target.value)}
                placeholder="e.g., Handcrafted Ceramic Bowl"
                required
                className="font-[family-name:var(--font-dm-sans)]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="font-[family-name:var(--font-dm-sans)]">
                Category
              </Label>
              <Select value={formData.category} onValueChange={(value) => updateFormData("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ceramics">Ceramics</SelectItem>
                  <SelectItem value="miyuki">Miyuki Beadwork</SelectItem>
                  <SelectItem value="jewelry">Jewelry</SelectItem>
                  <SelectItem value="textiles">Textiles</SelectItem>
                  <SelectItem value="woodwork">Woodwork</SelectItem>
                  <SelectItem value="glasswork">Glasswork</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price" className="font-[family-name:var(--font-dm-sans)]">
                  Price ($)
                </Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => updateFormData("price", e.target.value)}
                  placeholder="85"
                  required
                  className="font-[family-name:var(--font-dm-sans)]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock" className="font-[family-name:var(--font-dm-sans)]">
                  Stock Quantity
                </Label>
                <Input
                  id="stock"
                  type="number"
                  value={formData.stock}
                  onChange={(e) => updateFormData("stock", e.target.value)}
                  placeholder="10"
                  required
                  className="font-[family-name:var(--font-dm-sans)]"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Description & Story */}
      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Description & Story</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description" className="font-[family-name:var(--font-dm-sans)]">
              Product Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => updateFormData("description", e.target.value)}
              placeholder="Describe your product's features, quality, and what makes it special..."
              rows={4}
              required
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="story" className="font-[family-name:var(--font-dm-sans)]">
              Artisan's Story
            </Label>
            <Textarea
              id="story"
              value={formData.story}
              onChange={(e) => updateFormData("story", e.target.value)}
              placeholder="Share the story behind this piece - your inspiration, techniques, or cultural significance..."
              rows={4}
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Product Details */}
      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Product Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="materials" className="font-[family-name:var(--font-dm-sans)]">
                Materials
              </Label>
              <Input
                id="materials"
                value={formData.materials}
                onChange={(e) => updateFormData("materials", e.target.value)}
                placeholder="e.g., High-fire stoneware clay, lead-free glaze"
                className="font-[family-name:var(--font-dm-sans)]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dimensions" className="font-[family-name:var(--font-dm-sans)]">
                Dimensions
              </Label>
              <Input
                id="dimensions"
                value={formData.dimensions}
                onChange={(e) => updateFormData("dimensions", e.target.value)}
                placeholder="e.g., 8&quot; diameter x 3&quot; height"
                className="font-[family-name:var(--font-dm-sans)]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="careInstructions" className="font-[family-name:var(--font-dm-sans)]">
                Care Instructions
              </Label>
              <Input
                id="careInstructions"
                value={formData.careInstructions}
                onChange={(e) => updateFormData("careInstructions", e.target.value)}
                placeholder="e.g., Hand wash recommended, microwave safe"
                className="font-[family-name:var(--font-dm-sans)]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shippingTime" className="font-[family-name:var(--font-dm-sans)]">
                Shipping Time
              </Label>
              <Input
                id="shippingTime"
                value={formData.shippingTime}
                onChange={(e) => updateFormData("shippingTime", e.target.value)}
                placeholder="e.g., 5-7 business days"
                className="font-[family-name:var(--font-dm-sans)]"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submit Buttons */}
      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
        <Button type="submit">Publish Product</Button>
      </div>
    </form>
  )
}
