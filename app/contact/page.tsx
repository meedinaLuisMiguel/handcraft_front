import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { Header } from "@/components/layout/header"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">Ponte en Contacto</h1>
            <p className="text-xl text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              ¿Tienes preguntas sobre nuestra plataforma o necesitas ayuda para conectar con artesanos? Estamos aquí
              para ayudarte.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>
  )
}
