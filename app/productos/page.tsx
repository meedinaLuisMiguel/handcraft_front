import { Header } from "@/components/layout/header"
import { SearchBar } from "@/components/products/search-bar"
import { ProductFilters } from "@/components/products/product-filters"
import { ProductGrid } from "@/components/products/product-grid"

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
              Productos Artesanales
            </h1>
            <p className="text-lg text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Descubre piezas únicas hechas a mano por artesanos talentosos
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <ProductFilters />
            </aside>

            <main className="flex-1">
              <div className="mb-6">
                <SearchBar />
              </div>
              <ProductGrid />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}
