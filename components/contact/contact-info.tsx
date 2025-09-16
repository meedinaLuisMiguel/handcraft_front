import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MessageCircle, Clock, MapPin } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Información de Contacto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start space-x-4">
            <Mail className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Soporte por Email</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">soporte@handcraft.com</p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Para consultas generales y soporte
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <MessageCircle className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Chat en Vivo</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Disponible en nuestra plataforma
              </p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Conecta directamente con los artesanos
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Clock className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Tiempo de Respuesta</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">Dentro de 24 horas</p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Lunes - Viernes, 9 AM - 6 PM COT
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <MapPin className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Comunidad Colombiana</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Conectando artesanos de toda Colombia
              </p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Desde Cartagena hasta Medellín y Bogotá
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Preguntas Frecuentes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">
              ¿Cómo contacto directamente a un artesano?
            </h4>
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Visita cualquier página de producto y haz clic en "Contactar Artesano" para iniciar una conversación sobre
              pedidos personalizados o preguntas.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">
              ¿Cómo me convierto en vendedor?
            </h4>
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Haz clic en "Convertirse en Vendedor" en nuestra página principal para crear tu perfil de artesano y
              comenzar a listar tus productos hechos a mano.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">
              ¿Qué métodos de pago aceptan?
            </h4>
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Aceptamos todas las tarjetas de crédito principales, PSE, Nequi y otros métodos de pago seguros a través
              de nuestra plataforma.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
