import Link from "next/link"
import { Header } from "@/components/layout/header"
import { RegisterForm } from "@/components/auth/register-form"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12 pt-35">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">Únete a Handcraft</h1>
            <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Crea tu cuenta y comienza tu viaje artesanal
            </p>
          </div>

          <RegisterForm />

          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              ¿Ya tienes una cuenta?{" "}
              <Link href="/iniciar-sesion" className="text-primary hover:underline font-medium">
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
