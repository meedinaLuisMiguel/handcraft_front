"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Send, Paperclip, MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"

const messages = [
  {
    id: "1",
    sender: "customer",
    content: "Hi Maria! I'm interested in your ceramic bowl. Could you tell me more about the glazing process?",
    timestamp: "Yesterday, 2:30 PM",
    avatar: "/placeholder.svg",
    name: "Sarah Johnson",
  },
  {
    id: "2",
    sender: "artisan",
    content:
      "Hello Sarah! Thank you for your interest. The glaze is made from local minerals here in Oaxaca. It's a traditional recipe passed down from my grandmother. The blue color comes from copper oxide, and each piece is fired at 1200°C for that beautiful finish.",
    timestamp: "Yesterday, 3:15 PM",
    avatar: "/placeholder.svg",
    name: "Maria Rodriguez",
  },
  {
    id: "3",
    sender: "customer",
    content:
      "That sounds amazing! The cultural heritage aspect is exactly what I'm looking for. Would it be possible to create a matching set of bowls?",
    timestamp: "Yesterday, 4:00 PM",
    avatar: "/placeholder.svg",
    name: "Sarah Johnson",
  },
  {
    id: "4",
    sender: "artisan",
    content:
      "I'd be happy to create a custom set for you. I can make 4 or 6 bowls in the same style. Each piece takes about 3 days to complete from start to finish. Would you like me to send you some photos of similar sets I've made?",
    timestamp: "Today, 9:00 AM",
    avatar: "/placeholder.svg",
    name: "Maria Rodriguez",
  },
]

export function MessageThread() {
  const [newMessage, setNewMessage] = useState("")

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    console.log("[v0] Sending message:", newMessage)
    // TODO: Implement message sending
    setNewMessage("")
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Thread Header */}
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="/placeholder.svg" alt="Maria Rodriguez" />
              <AvatarFallback>MR</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Maria Rodriguez</h3>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Re: Handcrafted Ceramic Bowl
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn("flex space-x-3", message.sender === "customer" ? "justify-end" : "justify-start")}
          >
            {message.sender === "artisan" && (
              <Avatar className="w-8 h-8">
                <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.name} />
                <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
              </Avatar>
            )}
            <div className={cn("max-w-xs lg:max-w-md", message.sender === "customer" ? "order-1" : "order-2")}>
              <Card
                className={cn("p-3", message.sender === "customer" ? "bg-primary text-primary-foreground" : "bg-muted")}
              >
                <p className="text-sm font-[family-name:var(--font-dm-sans)]">{message.content}</p>
              </Card>
              <p className="text-xs text-muted-foreground mt-1 font-[family-name:var(--font-dm-sans)]">
                {message.timestamp}
              </p>
            </div>
            {message.sender === "customer" && (
              <Avatar className="w-8 h-8 order-2">
                <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.name} />
                <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <form onSubmit={handleSendMessage} className="flex space-x-2">
          <Button type="button" variant="ghost" size="icon">
            <Paperclip className="w-4 h-4" />
          </Button>
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 font-[family-name:var(--font-dm-sans)]"
          />
          <Button type="submit" size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
