"use client"

import { useState, useRef } from "react"
import { sendContactEmail } from "@/app/actions/send-email"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { WhiteInput } from "@/components/ui/white-input"
import { WhiteTextarea } from "@/components/ui/white-textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle2, AlertCircle } from "lucide-react"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{ success?: boolean; error?: string } | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true)
    setResult(null)

    const response = await sendContactEmail(formData)

    if (response.success) {
      setResult({ success: true })
      formRef.current?.reset() // Limpia el formulario
    } else {
      setResult({ error: response.error })
    }

    setIsSubmitting(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Envíanos un Mensaje</CardTitle>
      </CardHeader>
      <CardContent>
        {result?.success && (
          <Alert className="mb-6 border-green-500 text-green-700 bg-green-50">
            <CheckCircle2 className="h-4 w-4" />
            <AlertTitle>¡Enviado!</AlertTitle>
            <AlertDescription>Gracias por escribirnos. Te responderemos pronto.</AlertDescription>
          </Alert>
        )}

        {result?.error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{result.error}</AlertDescription>
          </Alert>
        )}

        <form ref={formRef} action={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <WhiteInput name="name" label="Nombre Completo" required />
            </div>
            <div>
              <WhiteInput name="email" label="Correo Electrónico" type="email" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-earth-800 font-[family-name:var(--font-dm-sans)]">
              Categoría
            </label>
            <Select name="category" required defaultValue="general">
              <SelectTrigger className="bg-white border-sage-200 focus:border-sage-400">
                <SelectValue placeholder="Selecciona una categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">Consulta General</SelectItem>
                <SelectItem value="seller-support">Soporte para Vendedores</SelectItem>
                <SelectItem value="buyer-support">Soporte para Compradores</SelectItem>
                <SelectItem value="partnership">Alianzas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <WhiteInput name="subject" label="Asunto" required />
          </div>

          <div>
            <WhiteTextarea name="message" label="Mensaje" rows={6} required />
          </div>

          <Button type="submit" className="w-full btn-hover" disabled={isSubmitting}>
            {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}