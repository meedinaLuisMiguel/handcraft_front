import { ProductDetail } from "@/components/products/product-detail"
import { RelatedProducts } from "@/components/products/related-products"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Header } from "@/components/layout/header" // Importación corregida

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Global para consistencia */}
      <Header />

      <div className="pt-24 container mx-auto px-4 py-8">
        {/* Botón traducido */}
        <Link href="/productos" className="inline-flex items-center text-primary hover:underline mb-6 font-[family-name:var(--font-dm-sans)]">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Productos
        </Link>

        {/* Detalle del producto */}
        <ProductDetail productId={params.id} />

        {/* Productos relacionados */}
        <div className="mt-16">
          <RelatedProducts />
        </div>
      </div>
    </div>
  )
}