import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters } from "@/components/products/product-filters"
import { SearchBar } from "@/components/products/search-bar"
import { Header } from "@/components/layout/header"

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Global */}
      <Header />

      <div className="pt-24 container mx-auto px-4 py-8">
        {/* Encabezado de Página */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
            Descubre Tesoros Artesanales
          </h1>
          <p className="text-lg text-muted-foreground font-[family-name:var(--font-dm-sans)]">
            Explora piezas únicas creadas por artesanos talentosos de todo el país
          </p>
        </div>

        {/* Barra de Búsqueda */}
        <div className="mb-8">
          <SearchBar />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Barra Lateral de Filtros */}
          <aside className="lg:w-64 flex-shrink-0">
            <ProductFilters />
          </aside>

          {/* Grilla de Productos */}
          <main className="flex-1">
            <ProductGrid />
          </main>
        </div>
      </div>
    </div>
  )
}