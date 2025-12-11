import { MessagesList } from "@/components/messages/messages-list"
import { MessageThread } from "@/components/messages/message-thread"
import { Header } from "@/components/layout/header"

export default function MessagesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Usamos el Header global */}
      <Header />

      {/* Ajustamos el padding top (pt-28) para que el contenido no quede oculto tras el header fijo */}
      <div className="pt-28 flex h-screen">
        <div className="h-full border-r border-border">
            <MessagesList />
        </div>
        <MessageThread />
      </div>
    </div>
  )
}