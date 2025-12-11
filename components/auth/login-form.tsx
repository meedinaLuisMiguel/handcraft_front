"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation" // Importar el router
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { WhiteInput } from "@/components/ui/white-input"

export function LoginForm() {
  const router = useRouter() // Inicializar el router
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      console.log("[v0] Intento de inicio de sesión:", { email })
      
      // Simular tiempo de espera de red
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      // AQUÍ ESTÁ EL CAMBIO: Redirigir en lugar de solo alertar
      // Puedes cambiar la ruta destino según necesites (ej: /seller/dashboard)
      router.push("/") 
      
    } catch (err) {
      setError("Correo electrónico o contraseña inválidos")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Iniciar Sesión</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <WhiteInput
            label="Correo Electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <WhiteInput
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" className="w-full btn-hover" disabled={isLoading}>
            {isLoading ? "Iniciando Sesión..." : "Iniciar Sesión"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}