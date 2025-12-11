import { Header } from "@/components/layout/header"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="pt-35">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">Contáctanos</h1>
            <p className="text-lg text-muted-foreground font-[family-name:var(--font-dm-sans)] max-w-2xl mx-auto">
              ¿Tienes preguntas sobre nuestros productos artesanales o necesitas ayuda? Estamos aquí para ayudarte a
              conectar con los mejores artesanos.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>
  )
}
