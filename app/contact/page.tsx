import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
            Handcraft
          </Link>
          <nav className="flex items-center space-x-4">
            <Link
              href="/products"
              className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)]"
            >
              Products
            </Link>
            <Link
              href="/stories"
              className="text-muted-foreground hover:text-foreground font-[family-name:var(--font-dm-sans)]"
            >
              Stories
            </Link>
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">Get in Touch</h1>
            <p className="text-xl text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Have questions about our platform or need help connecting with artisans? We're here to help.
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
