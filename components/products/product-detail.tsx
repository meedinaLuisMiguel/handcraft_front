"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Heart, MessageCircle, Shield } from "lucide-react"
import { ContactArtisanModal } from "./contact-artisan-modal"

interface ProductDetailProps {
  productId: string
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFavorited, setIsFavorited] = useState(false)
  const [showContactModal, setShowContactModal] = useState(false)

  // Mock product data - in real app, fetch based on productId
  const product = {
    id: productId,
    name: "Handcrafted Ceramic Bowl",
    price: 85,
    images: [
      "/handmade-ceramic-bowl-with-blue-glaze-main-view.jpg",
      "/beautiful-ceramic-bowl-with-earth-tones.jpg",
      "/placeholder-r2ggg.png",
      "/placeholder-ierij.png",
    ],
    artisan: {
      name: "Maria Rodriguez",
      avatar: "/placeholder.svg",
      location: "Oaxaca, Mexico",
      yearsActive: 15,
      totalSales: 234,
    },
    category: "Ceramics",
    rating: 4.8,
    reviews: 24,
    description:
      "This beautiful ceramic bowl is handcrafted using traditional techniques passed down through generations. Each piece is unique, featuring a stunning blue glaze that catches the light beautifully. Perfect for serving or as a decorative piece.",
    story:
      "Maria learned pottery from her grandmother in the mountains of Oaxaca. Each bowl takes 3 days to complete, from shaping the clay to the final firing. The blue glaze is made from local minerals, giving each piece its distinctive character.",
    dimensions: '8" diameter x 3" height',
    materials: "High-fire stoneware clay, lead-free glaze",
    careInstructions: "Hand wash recommended, microwave and dishwasher safe",
    shippingTime: "5-7 business days",
  }

  return (
    <>
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square relative overflow-hidden rounded-lg bg-muted">
            <Image
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square relative overflow-hidden rounded-md border-2 ${
                  selectedImage === index ? "border-primary" : "border-transparent"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} view ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="text-3xl font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-[family-name:var(--font-dm-sans)]">{product.rating}</span>
                <span className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>
            <p className="text-3xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
              ${product.price}
            </p>
          </div>

          {/* Artisan Info */}
          <Card>
            <CardHeader>
              <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Meet the Artisan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={product.artisan.avatar || "/placeholder.svg"} alt={product.artisan.name} />
                  <AvatarFallback>{product.artisan.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">{product.artisan.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span className="font-[family-name:var(--font-dm-sans)]">{product.artisan.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                    {product.artisan.yearsActive} years crafting • {product.artisan.totalSales} items sold
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={() => setIsFavorited(!isFavorited)}
              variant="outline"
              size="icon"
              className={isFavorited ? "text-red-500 border-red-500" : ""}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? "fill-current" : ""}`} />
            </Button>
            <Button className="flex-1">Add to Cart</Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-transparent"
              onClick={() => setShowContactModal(true)}
            >
              <MessageCircle className="w-4 h-4" />
              Contact Artisan
            </Button>
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">Description</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.description}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">Artisan's Story</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.story}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Dimensions</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.dimensions}</p>
              </div>
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Materials</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.materials}</p>
              </div>
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Care Instructions</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                  {product.careInstructions}
                </p>
              </div>
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Shipping</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.shippingTime}</p>
              </div>
            </div>
          </div>

          {/* Trust Signals */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              <span className="font-[family-name:var(--font-dm-sans)]">Authenticity Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      <ContactArtisanModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        artisan={product.artisan}
        product={product}
      />
    </>
  )
}
