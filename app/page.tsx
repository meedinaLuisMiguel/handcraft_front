import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FeaturedProductsCarousel } from "@/components/home/featured-products-carousel"
import { Header } from "@/components/layout/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center max-w-4xl">
            <h2 className="text-5xl font-bold mb-6 text-foreground font-[family-name:var(--font-space-grotesk)] text-balance">
              Descubre Tesoros Únicos Hechos a Mano
            </h2>
            <p className="text-xl text-muted-foreground mb-8 font-[family-name:var(--font-dm-sans)] text-pretty">
              Conecta con artesanos talentosos y explora auténticas cerámicas hechas a mano, trabajos en miyuki y más.
              Cada pieza cuenta una historia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/registro?type=customer">
                <Button size="lg" className="w-full sm:w-auto btn-hover">
                  Comenzar a Comprar
                </Button>
              </Link>
              <Link href="/registro?type=seller">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent btn-hover">
                  Ser Vendedor
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
                Artesanías Destacadas
              </h3>
              <p className="text-lg text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Descubre piezas excepcionales de nuestra talentosa comunidad de artesanos
              </p>
            </div>
            <FeaturedProductsCarousel />
            <div className="text-center mt-8">
              <Link href="/productos">
                <Button size="lg" className="btn-hover">
                  Explorar Todos los Productos
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-muted">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
                Historias Detrás del Arte
              </h3>
              <p className="text-lg text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Descubre las ricas historias y viajes personales de nuestros artesanos
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="overflow-hidden card-hover">
                <div className="aspect-[4/3] relative">
                  <img
                    src="/beautiful-ceramic-bowl-with-earth-tones.jpg"
                    alt="Historia cerámica de María"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">
                    Tres Generaciones de Maestría Cerámica
                  </h4>
                  <p className="text-muted-foreground mb-4 font-[family-name:var(--font-dm-sans)]">
                    María Rodríguez comparte cómo las técnicas de su abuela de Oaxaca continúan inspirando su trabajo
                    cerámico contemporáneo.
                  </p>
                  <Link
                    href="/historias/maria-ceramic-legacy"
                    className="text-primary hover:underline font-[family-name:var(--font-dm-sans)] transition-colors"
                  >
                    Lee su historia →
                  </Link>
                </CardContent>
              </Card>
              <Card className="overflow-hidden card-hover">
                <div className="aspect-[4/3] relative">
                  <img
                    src="/colorful-miyuki-seed-bead-bracelet.jpg"
                    alt="Historia tradición miyuki"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">
                    El Arte Ancestral del Trabajo en Miyuki
                  </h4>
                  <p className="text-muted-foreground mb-4 font-[family-name:var(--font-dm-sans)]">
                    Explorando la tradición japonesa centenaria del tejido con cuentas semilla y sus interpretaciones
                    modernas.
                  </p>
                  <Link
                    href="/historias/miyuki-beading-tradition"
                    className="text-primary hover:underline font-[family-name:var(--font-dm-sans)] transition-colors"
                  >
                    Descubre la tradición →
                  </Link>
                </CardContent>
              </Card>
            </div>
            <div className="text-center">
              <Link href="/historias">
                <Button size="lg" variant="outline" className="bg-background btn-hover">
                  Leer Todas las Historias
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h3 className="text-3xl font-bold text-center mb-12 font-[family-name:var(--font-space-grotesk)]">
              ¿Por Qué Elegir Handcraft?
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Historias Auténticas</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                    Cada producto viene con la historia del artesano, conectándote con las manos que lo crearon.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Conexión Directa</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                    Comunícate directamente con los artesanos para aprender sobre su arte y solicitar piezas
                    personalizadas.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Artesanía de Calidad</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                    Descubre artículos únicos y de alta calidad hechos a mano que no encontrarás en ningún otro lugar.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
