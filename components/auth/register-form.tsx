"use client"

import type React from "react"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { WhiteInput } from "@/components/ui/white-input"

export function RegisterForm() {
  const searchParams = useSearchParams()
  const defaultType = searchParams.get("type") || "customer"

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: defaultType,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden")
      setIsLoading(false)
      return
    }

    try {
      console.log("[v0] Registration attempt:", {
        name: formData.name,
        email: formData.email,
        userType: formData.userType,
      })

      await new Promise((resolve) => setTimeout(resolve, 1000))
      alert(`¡Registro exitoso como ${formData.userType === "seller" ? "vendedor" : "cliente"}! (Modo demo)`)
    } catch (err) {
      setError("El registro falló. Por favor intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Crear Cuenta</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-3">
            <Label className="font-[family-name:var(--font-dm-sans)] text-sage-700 font-medium">Quiero:</Label>
            <RadioGroup
              value={formData.userType}
              onValueChange={(value) => updateFormData("userType", value)}
              className="flex flex-col space-y-3"
            >
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="customer" id="customer" className="border-sage-300 text-sage-600" />
                <Label htmlFor="customer" className="font-[family-name:var(--font-dm-sans)] text-earth-700">
                  Comprar artesanías hechas a mano
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="seller" id="seller" className="border-sage-300 text-sage-600" />
                <Label htmlFor="seller" className="font-[family-name:var(--font-dm-sans)] text-earth-700">
                  Vender mis artesanías hechas a mano
                </Label>
              </div>
            </RadioGroup>
          </div>

          <WhiteInput
            label="Nombre Completo"
            type="text"
            value={formData.name}
            onChange={(e) => updateFormData("name", e.target.value)}
            required
          />

          <WhiteInput
            label="Correo Electrónico"
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData("email", e.target.value)}
            required
          />

          <WhiteInput
            label="Contraseña"
            type="password"
            value={formData.password}
            onChange={(e) => updateFormData("password", e.target.value)}
            required
          />

          <WhiteInput
            label="Confirmar Contraseña"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => updateFormData("confirmPassword", e.target.value)}
            required
          />

          <Button type="submit" className="w-full btn-hover" disabled={isLoading}>
            {isLoading
              ? "Creando Cuenta..."
              : `Crear Cuenta de ${formData.userType === "seller" ? "Vendedor" : "Cliente"}`}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
