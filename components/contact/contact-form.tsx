"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { WhiteInput } from "@/components/ui/white-input"
import { WhiteTextarea } from "@/components/ui/white-textarea"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      console.log("[v0] Contact form submission:", formData)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitted(true)
    } catch (error) {
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (submitted) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">
            ¡Mensaje Enviado Exitosamente!
          </h3>
          <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
            Gracias por contactarnos. Te responderemos dentro de 24 horas.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Envíanos un Mensaje</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <WhiteInput
                label="Nombre Completo"
                value={formData.name}
                onChange={(e) => updateFormData("name", e.target.value)}
                required
              />
            </div>
            <div>
              <WhiteInput
                label="Correo Electrónico"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-earth-800 font-[family-name:var(--font-dm-sans)]">
              Categoría
            </label>
            <Select value={formData.category} onValueChange={(value) => updateFormData("category", value)}>
              <SelectTrigger className="bg-white border-sage-200 focus:border-sage-400">
                <SelectValue placeholder="Selecciona una categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">Consulta General</SelectItem>
                <SelectItem value="seller-support">Soporte para Vendedores</SelectItem>
                <SelectItem value="buyer-support">Soporte para Compradores</SelectItem>
                <SelectItem value="technical">Problema Técnico</SelectItem>
                <SelectItem value="partnership">Alianzas</SelectItem>
                <SelectItem value="press">Prensa y Medios</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <WhiteInput
              label="Asunto"
              value={formData.subject}
              onChange={(e) => updateFormData("subject", e.target.value)}
              required
            />
          </div>

          <div>
            <WhiteTextarea
              label="Mensaje"
              value={formData.message}
              onChange={(e) => updateFormData("message", e.target.value)}
              rows={6}
              required
            />
          </div>

          <Button type="submit" className="w-full btn-hover" disabled={isSubmitting}>
            {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
