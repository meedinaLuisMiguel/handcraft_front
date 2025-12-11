import Link from "next/link"
import { Header } from "@/components/layout/header"
import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* AGREGADO: pt-32 (padding-top) para bajar el contenido */}
      <div className="container mx-auto px-4 py-12 pt-40"> 
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">
              Bienvenido de Vuelta
            </h1>
            <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Inicia sesión en tu cuenta de Handcraft
            </p>
          </div>

          <LoginForm />

          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              ¿No tienes una cuenta?{" "}
              <Link href="/registro" className="text-primary hover:underline font-medium">
                Regístrate aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}