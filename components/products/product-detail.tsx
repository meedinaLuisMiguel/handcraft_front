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

  // Datos simulados traducidos al español latino
  const product = {
    id: productId,
    name: "Tazón de Cerámica Artesanal",
    price: 85000, 
    currency: "COP",
    images: [
      "/handmade-ceramic-bowl-with-blue-glaze-main-view.jpg",
      "/beautiful-ceramic-bowl-with-earth-tones.jpg",
      "/placeholder-r2ggg.png",
      "/placeholder-ierij.png",
    ],
    artisan: {
      name: "María Rodríguez",
      avatar: "/placeholder.svg",
      location: "Ráquira, Boyacá",
      yearsActive: 15,
      totalSales: 234,
    },
    category: "Cerámicas",
    rating: 4.8,
    reviews: 24,
    description:
      "Este hermoso tazón de cerámica está hecho a mano utilizando técnicas tradicionales transmitidas de generación en generación. Cada pieza es única y presenta un impresionante esmalte azul que captura la luz maravillosamente. Perfecto para servir o como pieza decorativa.",
    story:
      "María aprendió alfarería de su abuela en las montañas de Boyacá. Cada tazón tarda 3 días en completarse, desde el modelado de la arcilla hasta la cocción final. El esmalte azul está hecho de minerales locales, dando a cada pieza su carácter distintivo.",
    dimensions: '20cm diámetro x 8cm alto',
    materials: "Arcilla de gres de alta temperatura, esmalte sin plomo",
    careInstructions: "Se recomienda lavar a mano, apto para microondas y lavavajillas",
    shippingTime: "5-7 días hábiles",
  }

  return (
    <>
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Imágenes del Producto */}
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
                  alt={`${product.name} vista ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Información del Producto */}
        <div className="space-y-6">
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="text-3xl font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-[family-name:var(--font-dm-sans)]">{product.rating}</span>
                <span className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                  ({product.reviews} reseñas)
                </span>
              </div>
            </div>
            <p className="text-3xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
              ${product.price.toLocaleString("es-CO")} {product.currency}
            </p>
          </div>

          {/* Información del Artesano */}
          <Card>
            <CardHeader>
              <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Conoce al Artesano</CardTitle>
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
                    {product.artisan.yearsActive} años creando • {product.artisan.totalSales} ventas
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Acciones */}
          <div className="flex gap-3">
            <Button
              onClick={() => setIsFavorited(!isFavorited)}
              variant="outline"
              size="icon"
              className={isFavorited ? "text-red-500 border-red-500" : ""}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? "fill-current" : ""}`} />
            </Button>
            <Button className="flex-1 btn-hover">Añadir al Carrito</Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-transparent btn-hover"
              onClick={() => setShowContactModal(true)}
            >
              <MessageCircle className="w-4 h-4" />
              Contactar Artesano
            </Button>
          </div>

          {/* Detalles Técnicos */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">Descripción</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.description}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">Historia</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.story}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Dimensiones</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.dimensions}</p>
              </div>
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Materiales</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.materials}</p>
              </div>
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Cuidados</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                  {product.careInstructions}
                </p>
              </div>
              <div>
                <h4 className="font-medium font-[family-name:var(--font-space-grotesk)]">Envío</h4>
                <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">{product.shippingTime}</p>
              </div>
            </div>
          </div>

          {/* Señales de Confianza */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              <span className="font-[family-name:var(--font-dm-sans)]">Autenticidad Garantizada</span>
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